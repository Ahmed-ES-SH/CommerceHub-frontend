import { readDraftAnswer, type DraftAnswer, type DraftHalt } from "@/app/helpers/dashboard/landingDraftAnswer";
import { refusalOf, standingPlaces, type DraftRefusal } from "@/app/helpers/dashboard/landingDraftRefusal";
import { draftProblems } from "@/app/helpers/dashboard/landingPageBar";
import { draftKey } from "@/app/helpers/global/storePageMappers";
import type { DraftTransport, DraftView, ServerPage } from "@/app/lib/dashboard/landingDraft";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";

/*
  The draft of one store's landing page in this tab, and what the server holds
  of it. It lives outside React, so a new visit of the builder and a save that
  is still running work on the same draft. What keeps a seller's work safe:
  - every save names the draft version it started from, which is held here;
  - a send without an answer may have been stored, so it is repeated first,
    with the same sections and version: Laravel answers an equal draft with
    200 whatever the version, which tells the new one;
  - one send at a time, and only for the builder that attached last;
  - after a halt (PAGE_CHANGED, above all) nothing is sent any more.
*/

/** Build notes 19: the draft saves itself one second after the last change. */
const SAVE_DELAY_MS = 1000;
const FIRST_RETRY_MS = 2000;
const LONGEST_RETRY_MS = 60_000;

type Job = {
  sections: DraftSection[];
  versionSeen: number;
  /** A send of it got no answer, so the server may hold it. */
  lost?: boolean;
};

function storedDraft({ sections, draft_version, draft_saved_at }: ServerPage) {
  return { sections, version: draft_version, savedAt: draft_saved_at };
}

export class LandingDraftSync {
  private server: ReturnType<typeof storedDraft>;
  private published: LandingPage["published"];
  private draft: DraftSection[];
  /** A send without a usable answer yet: running, or waiting to be repeated. */
  private unanswered: Job | null = null;
  private running: Promise<DraftAnswer> | null = null;
  private refusal: DraftRefusal | null = null;
  private halted: DraftHalt | null = null;
  /** The last send of the draft did not get it stored. */
  private failed = false;
  /** Sends in a row that the delay before the next one grows with. */
  private failures = 0;
  private notBefore = 0;
  private publishing = false;
  private publishFailedKey: string | null = null;
  private owner: object | null = null;
  private transport: DraftTransport;
  private timer: ReturnType<typeof setTimeout> | undefined;
  /** Grows when newer page data replaces the draft, so a publish under way stops sending. */
  private replaced = 0;
  private readonly listeners = new Set<() => void>();
  private view: DraftView;

  constructor(page: ServerPage, transport: DraftTransport) {
    this.server = storedDraft(page);
    this.published = page.published;
    this.draft = page.sections;
    this.transport = transport;
    this.view = this.readView();
  }

  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly getView = () => this.view;

  /** This builder is on screen now: it sends, and no other does. */
  attach(owner: object, transport: DraftTransport): void {
    this.owner = owner;
    this.transport = transport;
    this.schedule(SAVE_DELAY_MS);
  }

  /** The builder left the screen: what is owed is sent at once. */
  detach(owner: object): void {
    if (this.owner !== owner) return;
    this.owner = null;
    clearTimeout(this.timer);
    void this.flush();
  }

  change(owner: object, update: (sections: DraftSection[]) => DraftSection[]): void {
    if (this.halted || (this.owner && this.owner !== owner)) return;
    this.draft = update(this.draft);
    this.schedule(SAVE_DELAY_MS);
    this.emit();
  }

  /** Saves the draft as it is at this moment, then makes that what shoppers see. */
  async publish(owner: object, onPublished: () => void): Promise<void> {
    if (this.owner !== owner || this.publishing || this.halted) return;
    const sections = this.draft;
    this.publishing = true;
    this.publishFailedKey = null;
    clearTimeout(this.timer);
    this.emit();
    const version = await this.saveNow(sections);
    // A draft that couldn't be saved says why itself; it isn't published.
    if (version !== null) await this.sendPublish(version, sections, onPublished);
    this.publishing = false;
    this.emit();
    if (this.owner) this.schedule(SAVE_DELAY_MS);
    else void this.flush();
  }

  /*
    A new visit. Next.js may hand it page data from before this tab's own
    saves, so the newer draft version wins. A draft still owed to the server
    comes with it; one that may not be sent was left on purpose ("Leave").
  */
  resume(page: ServerPage): void {
    this.published = newerPublished(page.published, this.published);
    this.publishFailedKey = null;
    const newer = page.draft_version > this.server.version;
    // The page's draft shows that a send without an answer was stored.
    const arrived =
      newer && this.unanswered !== null && draftKey(page.sections) === draftKey(this.unanswered.sections);
    const keep = (!newer || arrived) && this.maySend(this.draft);
    if (newer) {
      if (!arrived) this.replaced += 1;
      this.server = storedDraft(page);
      this.unanswered = null;
      this.forgetFailures();
    }
    if (!keep) this.draft = this.unanswered?.sections ?? this.server.sections;
    // No listener is told: this runs while the new builder is being drawn.
    this.view = this.readView();
  }

  private holds(sections: DraftSection[]): boolean {
    return draftKey(sections) === draftKey(this.server.sections);
  }

  private maySend(sections: DraftSection[]): boolean {
    return draftProblems(sections) === null && draftKey(sections) !== this.refusal?.key;
  }

  /** What goes next: first the send that got no answer, exactly as it was. */
  private next(): Job | null {
    if (this.halted) return null;
    if (this.unanswered) return this.unanswered;
    if (this.holds(this.draft) || !this.maySend(this.draft)) return null;
    return { sections: this.draft, versionSeen: this.server.version };
  }

  private schedule(delay: number): void {
    clearTimeout(this.timer);
    if (!this.owner || this.publishing || this.running || !this.next()) return;
    this.timer = setTimeout(() => {
      const job = this.next();
      if (job) void this.send(job);
    }, Math.max(delay, this.notBefore - Date.now()));
  }

  private send(job: Job): Promise<DraftAnswer> {
    clearTimeout(this.timer);
    this.unanswered = job;
    this.running = this.transport.save(job.sections, job.versionSeen).then((raw) => {
      const answer = readDraftAnswer(raw);
      this.running = null;
      this.settle(job, answer);
      this.emit();
      const retry = Math.min(FIRST_RETRY_MS * 2 ** (this.failures - 1), LONGEST_RETRY_MS);
      this.schedule(answer.kind === "lost" || answer.kind === "failed" ? retry : SAVE_DELAY_MS);
      return answer;
    });
    this.emit();
    return this.running;
  }

  private settle(job: Job, answer: DraftAnswer): void {
    // Newer page data has replaced what this send was about.
    if (this.unanswered !== job) return;
    switch (answer.kind) {
      case "halt":
        this.halt(answer.halt);
        return;
      case "stored":
        this.unanswered = null;
        this.server = { sections: job.sections, version: answer.version, savedAt: answer.savedAt };
        this.forgetFailures();
        return;
      case "invalid":
        this.unanswered = null;
        this.forgetFailures();
        this.refusal = refusalOf(job.sections, answer.fields);
        return;
      case "lost":
        job.lost = true;
        this.failed = true;
        this.failures += 1;
        return;
      case "wait":
        this.notBefore = Date.now() + answer.seconds * 1000;
        this.failed = true;
        break;
      case "failed":
        this.failed = true;
        this.failures += 1;
        break;
    }
    // Turned away. One that went unanswered before may still be stored, so it stays.
    if (!job.lost) this.unanswered = null;
  }

  private forgetFailures(): void {
    this.refusal = null;
    this.failed = false;
    this.failures = 0;
  }

  /** The draft version under which the server holds exactly these sections, or null. */
  private async saveNow(sections: DraftSection[]): Promise<number | null> {
    const replaced = this.replaced;
    while (this.running) await this.running;
    while (!this.halted && this.replaced === replaced) {
      if (!this.unanswered && this.holds(sections)) return this.server.version;
      if (!this.unanswered && !this.maySend(sections)) return null;
      const job = this.unanswered ?? { sections, versionSeen: this.server.version };
      if ((await this.send(job)).kind !== "stored") return null;
    }
    return null;
  }

  private async sendPublish(versionSeen: number, sections: DraftSection[], onPublished: () => void) {
    const answer = readDraftAnswer(await this.transport.publish(versionSeen));
    if (answer.kind === "halt") return this.halt(answer.halt);
    if (answer.kind !== "stored") {
      this.publishFailedKey = draftKey(sections);
      return;
    }
    // Before the new state is drawn, while the pressed button is still on screen.
    onPublished();
    this.published = { at: answer.publishedAt ?? new Date().toISOString(), sections };
  }

  /* Hands over what is owed once the builder is gone, and stops at the first send that isn't stored. */
  private async flush(): Promise<void> {
    await this.running;
    const wait = this.notBefore - Date.now();
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    let job = this.next();
    // A send that is stored can leave a newer change behind it.
    while (job && !this.owner && !this.publishing && !this.running) {
      if ((await this.send(job)).kind !== "stored") return;
      job = this.next();
    }
  }

  private halt(halt: DraftHalt): void {
    this.halted = halt;
    this.unanswered = null;
    this.failed = false;
    clearTimeout(this.timer);
  }

  private emit(): void {
    this.view = this.readView();
    for (const listener of this.listeners) listener();
  }

  private readView(): DraftView {
    const key = draftKey(this.draft);
    const stored = this.holds(this.draft);
    const unsaved = this.unanswered !== null || !stored;
    return {
      sections: this.draft,
      savedAt: this.server.savedAt,
      published: this.published,
      changed: this.published !== null && key !== draftKey(this.published.sections),
      unsaved,
      saveFailed: unsaved && this.failed,
      refused: this.refusal && !stored ? standingPlaces(this.refusal, this.draft) : [],
      blocked: key === this.refusal?.key,
      publishing: this.publishing,
      publishFailed: key === this.publishFailedKey,
      halted: this.halted,
    };
  }
}

function newerPublished(page: LandingPage["published"], known: LandingPage["published"]) {
  if (!page || !known) return page ?? known;
  return Date.parse(page.at) > Date.parse(known.at) ? page : known;
}
