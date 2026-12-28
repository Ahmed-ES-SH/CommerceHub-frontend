import type { BffAnswer } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";

/*
  Why a change of the seller's products or coupons did not go through, as the
  lists, their dialogs and the Adjust stock panel tell it apart.
*/

export type VendorWriteProblem =
  /** The store this page shows is no longer the seller's. */
  | "STALE"
  /** The product, one of its options or the coupon was deleted meanwhile. */
  | "GONE"
  /** The store was suspended since the page was drawn. */
  | "NOT_WRITABLE"
  /** No usable answer, so the change may or may not have been saved. */
  | "NO_ANSWER"
  /** It was turned away, so nothing was saved. */
  | "FAILED";

/** The product a change is for, the store the page shows and the page's language. */
export type VendorProductTarget = { productId: string; storeId: number; locale: Locale };

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
export const VENDOR_WRITE_TIMEOUT_MS = 15_000;

export function vendorWriteProblem(answer: Exclude<BffAnswer, { kind: "ok" }>): VendorWriteProblem {
  // Only "asked too often" is turned away before anything happens.
  if (answer.kind === "failed") return answer.failure.kind === "tooMany" ? "FAILED" : "NO_ANSWER";
  if (answer.status === 404) return "GONE";
  switch (answer.code) {
    case "STORE_CHANGED":
    // No store at all any more.
    case "FORBIDDEN":
      return "STALE";
    case "STORE_NOT_WRITABLE":
      return "NOT_WRITABLE";
    default:
      return "FAILED";
  }
}
