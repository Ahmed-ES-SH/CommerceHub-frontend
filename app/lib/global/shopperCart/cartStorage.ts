import * as z from "zod/mini";
import type { CartAdjustment } from "@/app/lib/global/cartTypes";
import { cartAdjustmentSchema } from "@/app/lib/global/shopperCart/cartAnswerSchema";
import { cleanLines, type GuestLines } from "@/app/lib/global/shopperCart/cartLines";

/* What the cart keeps in this browser. Every value is checked on reading. */

export const GUEST_LINES_KEY = "commercehub.cart.v2";
const PENDING_MERGE_KEY = "commercehub.cart-merge.v1";
const MERGE_NOTICE_KEY = "commercehub.cart-merge-notice.v1";

const CART_KEYS = [GUEST_LINES_KEY, PENDING_MERGE_KEY, MERGE_NOTICE_KEY];

/** Earlier versions kept sample ids there, which could match other, real products. */
const OLD_KEYS = ["commercehub.cart.v1", "commercehub.started-orders.v1"];

/** A merge that was sent, or was about to be, and has no answer yet. */
export type PendingMerge = { userId: number; mergeId: string; lines: GuestLines };

const pendingMergeSchema = z.object({ userId: z.number(), mergeId: z.uuid(), lines: z.unknown() });
const mergeNoticeSchema = z.object({ userId: z.number(), adjustments: z.array(cartAdjustmentSchema) });

/** What storage refused (blocked, or full): it lives as long as this tab. */
const memory = new Map<string, string | null>();

function read(key: string): unknown {
  try {
    const kept = memory.get(key);
    return JSON.parse((kept === undefined ? localStorage.getItem(key) : kept) ?? "null");
  } catch {
    // Blocked, or not JSON.
    return null;
  }
}

/** Null deletes the value. */
function write(key: string, value: unknown) {
  const text = value === null ? null : JSON.stringify(value);
  try {
    if (text === null) localStorage.removeItem(key);
    else localStorage.setItem(key, text);
    memory.delete(key);
  } catch {
    memory.set(key, text);
  }
}

export function deleteOldCartKeys() {
  for (const key of OLD_KEYS) write(key, null);
}

/** True when the change that another tab made concerns the cart. Null: it emptied all storage. */
export function takeStorageChange(key: string | null): boolean {
  const changed = CART_KEYS.filter((cartKey) => key === null || key === cartKey);
  // The other tab's value is newer than one that only this tab knows.
  for (const cartKey of changed) memory.delete(cartKey);
  return changed.length > 0;
}

export function readGuestLines(): GuestLines {
  return cleanLines(read(GUEST_LINES_KEY));
}

export function writeGuestLines(lines: GuestLines) {
  write(GUEST_LINES_KEY, lines.length > 0 ? lines : null);
}

export function readPendingMerge(): PendingMerge | null {
  const { data } = pendingMergeSchema.safeParse(read(PENDING_MERGE_KEY));
  if (!data) return null;
  const lines = cleanLines(data.lines);
  return lines.length > 0 ? { ...data, lines } : null;
}

export function writePendingMerge(merge: PendingMerge | null) {
  write(PENDING_MERGE_KEY, merge);
}

/** The merge notice of this person; another person's is never shown. */
export function readMergeNotice(userId: number): CartAdjustment[] {
  const { data } = mergeNoticeSchema.safeParse(read(MERGE_NOTICE_KEY));
  return data?.userId === userId ? data.adjustments : [];
}

/** Adds to what this person hasn't dismissed yet. */
export function addToMergeNotice(userId: number, adjustments: CartAdjustment[]) {
  if (adjustments.length === 0) return;
  write(MERGE_NOTICE_KEY, { userId, adjustments: [...readMergeNotice(userId), ...adjustments] });
}

export function deleteMergeNotice() {
  write(MERGE_NOTICE_KEY, null);
}

export function clearCartStorage() {
  for (const key of CART_KEYS) write(key, null);
}
