import {
  sendToBff,
  type BffAnswer,
  type BffFailure,
  type BffRequest,
} from "@/app/helpers/global/sendToBff";
import type { Cart } from "@/app/lib/global/cartTypes";
import { defaultLocale, hasLocale, type Locale } from "@/app/lib/global/locales";
import { cartAnswerSchema } from "@/app/lib/global/shopperCart/cartAnswerSchema";
import type { GuestLines } from "@/app/lib/global/shopperCart/cartLines";

/* The cart's requests to /bff. None of them throws. */

/*
  Longer than the 8 seconds that /bff gives Laravel. Without a limit, one
  request that hangs would hold up every later change, and the merge lock.
*/
export const CART_TIMEOUT_MS = 15_000;

const FIRST_RETRY_MS = 2000;
const LONGEST_RETRY_MS = 60_000;

export type CartAnswer = { kind: "cart"; cart: Cart } | Exclude<BffAnswer, { kind: "ok" }>;

/** The language the root layout set: these requests also start outside of components. */
function pageLocale(): Locale {
  const { lang } = document.documentElement;
  return hasLocale(lang) ? lang : defaultLocale;
}

async function askForCart(request: Pick<BffRequest, "method" | "path" | "body">): Promise<CartAnswer> {
  const answer = await sendToBff({ ...request, locale: pageLocale(), timeoutMs: CART_TIMEOUT_MS });
  if (answer.kind !== "ok") return answer;
  const parsed = cartAnswerSchema.safeParse(answer.body);
  return parsed.success
    ? { kind: "cart", cart: parsed.data.data }
    : { kind: "failed", failure: { kind: "unexpected" } };
}

export function fetchSavedCart(): Promise<CartAnswer> {
  return askForCart({ method: "GET", path: "/bff/cart" });
}

/**
 * Adds lines on top of the saved quantities. Only a request with a
 * `mergeId` can be sent again without adding them twice.
 */
export function addToSavedCart(lines: GuestLines, mergeId?: string): Promise<CartAnswer> {
  return askForCart({ method: "POST", path: "/bff/cart/merge", body: { items: lines, merge_id: mergeId } });
}

/** 0 removes the line. */
export function saveLineQuantity(variantId: number, quantity: number): Promise<CartAnswer> {
  const path = `/bff/cart/items/${variantId}` as const;
  return quantity > 0
    ? askForCart({ method: "PUT", path, body: { quantity } })
    : askForCart({ method: "DELETE", path });
}

export function previewGuestCart(lines: GuestLines): Promise<CartAnswer> {
  return askForCart({ method: "POST", path: "/bff/cart/preview", body: { items: lines } });
}

/** How long to wait after `failures` earlier failures in a row and this one. */
export function retryDelay(failures: number, failure: BffFailure): number {
  if (failure.kind === "tooMany") return failure.seconds * 1000;
  return Math.min(FIRST_RETRY_MS * 2 ** failures, LONGEST_RETRY_MS);
}
