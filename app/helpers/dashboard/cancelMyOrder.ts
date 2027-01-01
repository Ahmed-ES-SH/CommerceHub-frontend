import type { OrderChangeCode } from "@/app/helpers/dashboard/orderChangeCode";
import { sendMyOrderAbandon, sendMyOrderCancel } from "@/app/helpers/dashboard/sendOrderChange";
import type { ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";

/** "refund": cancel a paid order. "unpaid": give up one that isn't paid. */
export type CancelQuestion = "refund" | "unpaid";

/** Shown in the page, after the dialog has closed. */
export type CancelNotice =
  | { kind: "success"; text: "cancelledRefund" | "cancelledUnpaid" }
  | { kind: "refusal"; text: "notCancellable" | "alreadyPaid" | "noAnswer" | "gone" };

export type CancelOutcome =
  | CancelNotice
  /** Nothing was saved: the dialog stays open and says so. */
  | { kind: "dialogError"; text: "failed" | "tooMany" | "demo" }
  /** The session is over. SessionWatch loads the page again, which asks to sign in. */
  | { kind: "signedOut" };

function failureEnd(code: OrderChangeCode): ChangeEnd<CancelOutcome> {
  const refusal = (text: Extract<CancelNotice, { kind: "refusal" }>["text"]) =>
    ({ outcome: { kind: "refusal", text }, refresh: true }) as const;
  const dialogError = (text: "failed" | "tooMany" | "demo") =>
    ({ outcome: { kind: "dialogError", text }, refresh: false }) as const;

  switch (code) {
    case "ORDER_NOT_CANCELLABLE":
    case "ILLEGAL_TRANSITION":
      return refusal("notCancellable");
    case "ORDER_ALREADY_PAID":
      return refusal("alreadyPaid");
    case "NO_ANSWER":
      return refusal("noAnswer");
    case "GONE":
      return refusal("gone");
    case "TOO_MANY":
      return dialogError("tooMany");
    case "SIGNED_OUT":
      return { outcome: { kind: "signedOut" }, refresh: false };
    case "DEMO_READ_ONLY":
      return dialogError("demo");
    // The last one is the seller's refusal.
    case "FAILED":
    case "STORE_NOT_WRITABLE":
      return dialogError("failed");
  }
}

/** Sends the shopper's answer to "cancel this order?". It does not throw. */
export async function cancelMyOrder(
  question: CancelQuestion,
  orderNumber: string,
  locale: Locale,
): Promise<ChangeEnd<CancelOutcome>> {
  const send = question === "refund" ? sendMyOrderCancel : sendMyOrderAbandon;
  const answer = await send(orderNumber, locale);
  if (!answer.ok) return failureEnd(answer.code);

  // The order's stock is free again, so the cart's figures are old.
  reloadCart();
  const text = question === "refund" ? "cancelledRefund" : "cancelledUnpaid";
  return { outcome: { kind: "success", text }, refresh: true };
}
