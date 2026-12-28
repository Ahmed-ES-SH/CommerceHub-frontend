import type { Cart } from "@/app/lib/global/cartTypes";
import { unitsIn, type GuestLines } from "@/app/lib/global/shopperCart/cartLines";
import { addOutcome, changeOutcome } from "@/app/lib/global/shopperCart/cartOutcomes";
import { overlayCart } from "@/app/lib/global/shopperCart/cartOverlay";
import {
  addToSavedCart,
  fetchSavedCart,
  retryDelay,
  saveLineQuantity,
  type CartAnswer,
} from "@/app/lib/global/shopperCart/cartRequests";
import { readGuestLines } from "@/app/lib/global/shopperCart/cartStorage";
import { mergeGuestLines, type MergeResult } from "@/app/lib/global/shopperCart/guestMerge";
import type {
  AddOutcome,
  CartAudience,
  CartView,
  ChangeOutcome,
  OwnedCart,
} from "@/app/lib/global/shopperCart/shopperCartTypes";

type AddJob = {
  kind: "add";
  variantId: number;
  quantity: number;
  finish: (outcome: AddOutcome) => void;
};

type SetJob = {
  kind: "set";
  variantId: number;
  quantity: number;
  /** Everyone whose click ended up in this change. */
  finish: ((outcome: ChangeOutcome) => void)[];
};

type Job = { kind: "merge" } | { kind: "load" } | AddJob | SetJob;

function abandon(job: Job) {
  if (job.kind === "add") job.finish({ kind: "failed" });
  if (job.kind === "set") for (const finish of job.finish) finish({ kind: "failed" });
}

type AccountCartOptions = {
  userId: number;
  audience: CartAudience;
  onChange: () => void;
  /** The saved cart changed: the other tabs load it again. */
  announceChange: () => void;
};

/**
 * The saved cart of one person. Everything it asks Laravel goes through one
 * queue, also loading and merging. An answer is therefore always newer than
 * the one before it.
 */
export function createAccountCart({ userId, audience, onChange, announceChange }: AccountCartOptions): OwnedCart {
  let saved: Cart | null = null;
  let savedAskedAt = 0;
  let loadFailed = false;
  let stopped = false;

  let running: Job | null = null;
  let runningSince = 0;
  let waiting: Job[] = [];
  let isWorking = false;
  let hasNews = false;
  /** The cart changed elsewhere while no component needed it. */
  let isStale = false;

  let mergeFailures = 0;
  let mergeBlockedUntil = 0;
  let isMergeRefused = false;
  let mergeTimer: ReturnType<typeof setTimeout> | undefined;

  function keepAnswer(cart: Cart, sentIds: number[]) {
    // Adjustments of lines that were sent are told by the outcome or the merge
    // notice. The rest are saved lines that are no longer sold.
    const told = new Set(sentIds.map(String));
    saved = { ...cart, adjustments: cart.adjustments.filter(({ variantId }) => !told.has(variantId)) };
    savedAskedAt = runningSince;
    loadFailed = false;
  }

  async function runLoad() {
    const answer = await fetchSavedCart();
    if (stopped) return;
    if (answer.kind === "cart") keepAnswer(answer.cart, []);
    else loadFailed = true;
  }

  function planAfterMerge(result: MergeResult) {
    if (result.kind === "noAnswer") {
      mergeBlockedUntil = Date.now() + retryDelay(mergeFailures, result.failure);
      mergeFailures += 1;
      askToMerge();
    }
    if (result.kind === "refused" && result.status === 401) {
      // The session is over: its store finds out and decides who owns the cart.
      loadFailed = true;
      return;
    }
    if (result.kind === "refused") isMergeRefused = true;
    if (!saved) push({ kind: "load" });
  }

  async function runMerge() {
    let merged: { cart: Cart; sent: GuestLines } | null = null;
    let result: MergeResult;
    do {
      result = await mergeGuestLines(userId, () => stopped);
      if (stopped) return;
      if (result.kind === "merged") merged = result;
    } while (result.kind === "merged" && result.hasMore);
    // Kept only now, so that the cart isn't shown between two merges.
    if (merged) {
      keepAnswer(merged.cart, merged.sent.map((line) => line.variant_id));
      mergeFailures = 0;
      hasNews = true;
    }
    planAfterMerge(result);
  }

  function takeChangeAnswer(answer: CartAnswer, variantId: number) {
    if (answer.kind === "cart") {
      keepAnswer(answer.cart, [variantId]);
      hasNews = true;
    } else if (answer.kind === "failed" || answer.status !== 401) {
      // Without an answer nobody knows if it was saved, so Laravel is asked. An add is never repeated.
      push({ kind: "load" });
    }
  }

  async function runAdd(job: AddJob) {
    const answer = await addToSavedCart([{ variant_id: job.variantId, quantity: job.quantity }]);
    if (stopped) return abandon(job);
    takeChangeAnswer(answer, job.variantId);
    job.finish(addOutcome(answer, job.variantId));
  }

  async function runSet(job: SetJob) {
    const answer = await saveLineQuantity(job.variantId, job.quantity);
    if (stopped) return abandon(job);
    takeChangeAnswer(answer, job.variantId);
    const outcome = changeOutcome(answer, job.variantId);
    for (const finish of job.finish) finish(outcome);
  }

  function run(job: Job): Promise<void> {
    switch (job.kind) {
      case "merge":
        return runMerge();
      case "load":
        return runLoad();
      case "add":
        return runAdd(job);
      case "set":
        return runSet(job);
    }
  }

  async function work() {
    if (isWorking) return;
    isWorking = true;
    for (let job = waiting.shift(); job; job = waiting.shift()) {
      running = job;
      runningSince = Date.now();
      await run(job);
      running = null;
      if (stopped) return;
      // Once per burst of clicks: every tab that hears it loads the cart.
      if (hasNews && waiting.length === 0) {
        hasNews = false;
        announceChange();
      }
      onChange();
    }
    isWorking = false;
  }

  function push(job: Job) {
    // Changes all go out; one merge and one load at a time are enough.
    const isOnceOnly = job.kind === "merge" || job.kind === "load";
    if (!isOnceOnly || !waiting.some(({ kind }) => kind === job.kind)) waiting.push(job);
    void work();
  }

  /** Merges now, or when the wait after a failure is over. */
  function askToMerge() {
    clearTimeout(mergeTimer);
    if (stopped || isMergeRefused) return;
    const wait = mergeBlockedUntil - Date.now();
    if (wait <= 0) push({ kind: "merge" });
    // Without subscribers, subscribersChanged() asks again later.
    else if (audience.hasSubscribers()) mergeTimer = setTimeout(askToMerge, wait);
  }

  /** The quantities that Laravel hasn't answered yet; the newest one of a line wins. */
  function askedQuantities(): Map<string, number> {
    const jobs = running ? [running, ...waiting] : waiting;
    const sets = jobs.filter((job): job is SetJob => job.kind === "set");
    return new Map(sets.map((job) => [String(job.variantId), job.quantity]));
  }

  function isSaving(): boolean {
    const jobs = running ? [running, ...waiting] : waiting;
    return jobs.some(({ kind }) => kind === "add" || kind === "set");
  }

  function isLoadUnderway(): boolean {
    return running?.kind === "load" || waiting.some((job) => job.kind === "load");
  }

  function view(): CartView {
    const saving = isSaving();
    const reading = isLoadUnderway();
    if (!saved) {
      // The guest lines are about to be merged: the header keeps counting them.
      const count = unitsIn(readGuestLines());
      const status = loadFailed ? "failed" : "loading";
      return { status, stores: [], count, noLongerSold: [], saving, reading, askedAt: 0 };
    }
    const asked = askedQuantities();
    const shown = overlayCart(saved, (variantId) => asked.get(variantId));
    return { status: "ready", saving, reading, askedAt: savedAskedAt, ...shown };
  }

  function reload() {
    if (!audience.hasSubscribers()) {
      isStale = true;
      return;
    }
    isStale = false;
    loadFailed = false;
    askToMerge();
    push({ kind: "load" });
    onChange();
  }

  // Loads the cart too, when there is nothing to merge or the merge fails.
  askToMerge();

  return {
    view,
    add: (variantId, quantity) =>
      new Promise((finish) => {
        push({ kind: "add", variantId, quantity, finish });
        onChange();
      }),
    setQuantity: (variantId, quantity) =>
      new Promise((finish) => {
        const older = waiting.find((job): job is SetJob => job.kind === "set" && job.variantId === variantId);
        // The new one goes last, not in the older one's place: an add of the
        // same item may be waiting between them.
        waiting = waiting.filter((job) => job !== older);
        push({ kind: "set", variantId, quantity, finish: [...(older?.finish ?? []), finish] });
        onChange();
      }),
    reload,
    guestLinesChanged: askToMerge,
    subscribersChanged() {
      if (!audience.hasSubscribers()) clearTimeout(mergeTimer);
      else if (isStale) reload();
      else askToMerge();
    },
    bagWatchersChanged() {
      // The header keeps one cart for hours, and stock and prices change meanwhile.
      // A first load, or one that is on its way, is fresh enough.
      const hasFirstAnswer = saved !== null || loadFailed;
      if (audience.showsBags() && hasFirstAnswer && !isLoadUnderway()) reload();
    },
    stop() {
      stopped = true;
      clearTimeout(mergeTimer);
      waiting.forEach(abandon);
      waiting = [];
    },
  };
}
