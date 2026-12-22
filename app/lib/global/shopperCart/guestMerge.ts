import type { BffFailure } from "@/app/helpers/global/sendToBff";
import type { Cart } from "@/app/lib/global/cartTypes";
import { subtractLines, type GuestLines } from "@/app/lib/global/shopperCart/cartLines";
import { addToSavedCart, CART_TIMEOUT_MS } from "@/app/lib/global/shopperCart/cartRequests";
import {
  addToMergeNotice,
  readGuestLines,
  readPendingMerge,
  writeGuestLines,
  writePendingMerge,
  type PendingMerge,
} from "@/app/lib/global/shopperCart/cartStorage";

/*
  Moves the guest lines of this browser into the account that is signed in
  (plan 03, D2 and D3). Only one tab does it at a time, and a request whose
  answer was lost is sent again as it was, with its own id: Laravel skips an
  id it has already merged.
*/

const LOCK = "commercehub.cart-merge";

/** Longer than the request of the tab that holds the lock can take. */
const LOCK_WAIT_MS = CART_TIMEOUT_MS + 5000;

export type MergeResult =
  | { kind: "nothingToMerge" }
  /** `hasMore`: lines were added to the guest cart while the request ran. */
  | { kind: "merged"; cart: Cart; sent: GuestLines; hasMore: boolean }
  | { kind: "noAnswer"; failure: BffFailure }
  | { kind: "refused"; status: number };

const NOTHING_TO_MERGE: MergeResult = { kind: "nothingToMerge" };

/** Laravel takes a UUID. crypto.randomUUID is missing on plain http, such as a phone opening the dev site. */
function newMergeId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  // The version (4) and variant bits of a random UUID.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}

/** The merge to send: this person's unfinished one, or a new one that is saved before it is sent. */
function prepareMerge(userId: number): PendingMerge | null {
  const unfinished = readPendingMerge();
  if (unfinished?.userId === userId) return unfinished;
  const lines = readGuestLines();
  const merge = lines.length > 0 ? { userId, mergeId: newMergeId(), lines } : null;
  // This also forgets an unfinished merge of someone else.
  writePendingMerge(merge);
  return merge;
}

/** Records in this browser that the lines are in the account. Nothing here waits, so no tab sees half of it. */
function finishMerge(merge: PendingMerge, cart: Cart) {
  // Signing out, or a tab without locks, may have finished it: the lines in storage are then other ones.
  if (readPendingMerge()?.mergeId !== merge.mergeId) return;
  writeGuestLines(subtractLines(readGuestLines(), merge.lines));
  writePendingMerge(null);
  // The answer also names saved lines that are no longer sold. The merge didn't change those.
  const sentIds = new Set(merge.lines.map((line) => String(line.variant_id)));
  addToMergeNotice(merge.userId, cart.adjustments.filter(({ variantId }) => sentIds.has(variantId)));
}

async function mergeOnce(userId: number, isStopped: () => boolean): Promise<MergeResult> {
  // Someone else may have signed in while this tab waited for the lock.
  const merge = isStopped() ? null : prepareMerge(userId);
  if (!merge) return NOTHING_TO_MERGE;

  const answer = await addToSavedCart(merge.lines, merge.mergeId);
  if (answer.kind === "failed") return { kind: "noAnswer", failure: answer.failure };
  if (answer.kind === "refused") return { kind: "refused", status: answer.status };
  // Also when the person has changed meanwhile: the lines did move.
  finishMerge(merge, answer.cart);
  return { kind: "merged", cart: answer.cart, sent: merge.lines, hasMore: readGuestLines().length > 0 };
}

/** Sends one merge if this browser has lines for the account. It never throws. */
export async function mergeGuestLines(userId: number, isStopped: () => boolean): Promise<MergeResult> {
  if (readGuestLines().length === 0 && readPendingMerge()?.userId !== userId) return NOTHING_TO_MERGE;
  const merge = () => mergeOnce(userId, isStopped);
  // Without locks (plain http), two tabs send the same id and Laravel merges it once.
  if (!navigator.locks) return merge();
  try {
    return await navigator.locks.request(LOCK, { signal: AbortSignal.timeout(LOCK_WAIT_MS) }, merge);
  } catch {
    // The lock didn't come in time.
    return { kind: "noAnswer", failure: { kind: "unavailable" } };
  }
}
