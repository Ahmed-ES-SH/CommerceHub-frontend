import {
  nameAndDescriptionChanges,
  type SavedStore,
  type StoreEdits,
} from "@/app/helpers/dashboard/savedStore";
import { saveStoreLogo, updateStore, type StoreAnswer } from "@/app/helpers/dashboard/storeRequests";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  Saving Store settings: the name and the description, then the logo, and only
  what changed. A step that fails stops the rest, and what went through before
  it stays saved. The look is not edited there, so it is never sent.
*/

type SettingsEdits = Pick<StoreEdits, "name" | "description" | "logo" | "removeLogo">;

export type SaveStep = "texts" | "logo";

type SaveProblem =
  /** No usable answer: it may or may not have been saved. */
  | { kind: "lost" }
  | { kind: "tooMany"; minutes: number }
  /** The logo itself was refused, so sending it again won't help. */
  | { kind: "image" }
  /** The demo seller can't do this. */
  | { kind: "demo" }
  | { kind: "failed" };

export type SaveOutcome =
  | { kind: "saved" }
  /** Suspended since the page was drawn. */
  | { kind: "notWritable" }
  /** No store any more: another tab deleted it. */
  | { kind: "gone" }
  /** The page is older than the store: that one was deleted and another opened. */
  | { kind: "stale" }
  | { kind: "notSaved"; step: SaveStep; textsSaved: boolean; problem: SaveProblem };

type SaveInput = {
  edits: SettingsEdits;
  saved: SavedStore;
  locale: Locale;
  /** Called after each step that went through, so pressing again doesn't repeat it. */
  onSaved: (store: ApiVendorStore, step: SaveStep) => void;
};

type Refusal = Exclude<StoreAnswer, { kind: "ok" }>;

function stoppedAt(step: SaveStep, textsSaved: boolean, answer: Refusal): SaveOutcome {
  const stopped = (problem: SaveProblem): SaveOutcome => ({ kind: "notSaved", step, textsSaved, problem });

  if (answer.kind === "failed") {
    const { failure } = answer;
    if (failure.kind !== "tooMany") return stopped({ kind: "lost" });
    return stopped({ kind: "tooMany", minutes: Math.ceil(failure.seconds / 60) });
  }
  if (answer.code === "STORE_NOT_WRITABLE") return { kind: "notWritable" };
  if (answer.code === "STORE_CHANGED") return { kind: "stale" };
  if (answer.code === "FORBIDDEN") return { kind: "gone" };
  if (answer.code === "DEMO_RESTRICTED") return stopped({ kind: "demo" });
  const imageRefused = step === "logo" && answer.fields.includes("logo");
  return stopped({ kind: imageRefused ? "image" : "failed" });
}

export async function updateVendorStore({ edits, saved, locale, onSaved }: SaveInput): Promise<SaveOutcome> {
  const changes = nameAndDescriptionChanges(edits, saved);
  if (changes) {
    const answer = await updateStore(saved.id, changes, locale);
    if (answer.kind !== "ok") return stoppedAt("texts", false, answer);
    onSaved(answer.store, "texts");
  }

  const logo = await saveStoreLogo(edits, saved, locale);
  if (logo) {
    if (logo.kind !== "ok") return stoppedAt("logo", changes !== null, logo);
    onSaved(logo.store, "logo");
  }
  return { kind: "saved" };
}

/** The words of the bar for a save that did not go through completely. */
export function saveFailureMessage(
  outcome: Exclude<SaveOutcome, { kind: "saved" | "gone" | "stale" }>,
  texts: {
    bar: Messages["storeSettings"]["bar"];
    retry: Messages["createStore"]["actions"];
    demo: string;
  },
  locale: Locale,
): string {
  const { bar, retry, demo } = texts;
  if (outcome.kind === "notWritable") return bar.suspended;

  const { step, textsSaved, problem } = outcome;
  if (problem.kind === "demo") return demo;
  if (problem.kind === "lost") {
    if (step === "texts") return bar.lost;
    return textsSaved ? bar.logoLostAfterTexts : bar.logoLost;
  }
  const logoNotSaved = textsSaved ? bar.logoNotSavedAfterTexts : bar.logoNotSaved;
  const whatFailed = step === "texts" ? bar.failed : logoNotSaved;
  // A refused image says what to do on its own field.
  if (problem.kind === "image") return whatFailed;
  const whenToRetry =
    problem.kind === "tooMany" ? formatPlural(retry.retryWait, problem.minutes, locale) : retry.retry;
  return `${whatFailed} ${whenToRetry}`;
}
