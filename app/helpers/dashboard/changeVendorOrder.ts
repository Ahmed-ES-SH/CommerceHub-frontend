import type { OrderChangeCode } from "@/app/helpers/dashboard/orderChangeCode";
import { sendVendorDelivery, sendVendorOrderCancel } from "@/app/helpers/dashboard/sendOrderChange";
import type { DeliveryStep } from "@/app/helpers/dashboard/vendorOrderView";
import type { ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";

/** What the seller is asked to confirm: a delivery step or the cancellation. */
export type VendorOrderQuestion = DeliveryStep | "cancel";

/** Shown in the page, after the dialog has closed. */
export type VendorOrderNotice =
  | { kind: "done"; text: VendorOrderQuestion }
  | { kind: "refusal"; text: "changed" | "noAnswer" | "suspended" | "gone" };

export type VendorOrderOutcome =
  | VendorOrderNotice
  /** Nothing was saved: the dialog stays open and says so. */
  | { kind: "dialogError"; text: "failed" | "tooMany" }
  /** The session is over. SessionWatch loads the page again, which asks to sign in. */
  | { kind: "signedOut" };

function failureEnd(code: OrderChangeCode): ChangeEnd<VendorOrderOutcome> {
  const refusal = (text: Extract<VendorOrderNotice, { kind: "refusal" }>["text"]) =>
    ({ outcome: { kind: "refusal", text }, refresh: true }) as const;
  const dialogError = (text: "failed" | "tooMany") =>
    ({ outcome: { kind: "dialogError", text }, refresh: false }) as const;

  switch (code) {
    case "ORDER_NOT_CANCELLABLE":
    case "ILLEGAL_TRANSITION":
      return refusal("changed");
    case "STORE_NOT_WRITABLE":
      return refusal("suspended");
    case "NO_ANSWER":
      return refusal("noAnswer");
    case "GONE":
      return refusal("gone");
    case "TOO_MANY":
      return dialogError("tooMany");
    case "SIGNED_OUT":
      return { outcome: { kind: "signedOut" }, refresh: false };
    // The last two are a shopper's and the demo admin's refusals.
    case "FAILED":
    case "ORDER_ALREADY_PAID":
    case "DEMO_READ_ONLY":
      return dialogError("failed");
  }
}

/** Sends the seller's answer to the question about an order. It does not throw. */
export async function changeVendorOrder(
  question: VendorOrderQuestion,
  orderNumber: string,
  locale: Locale,
): Promise<ChangeEnd<VendorOrderOutcome>> {
  const answer = await (question === "cancel"
    ? sendVendorOrderCancel(orderNumber, locale)
    : sendVendorDelivery(orderNumber, question, locale));
  if (!answer.ok) return failureEnd(answer.code);
  return { outcome: { kind: "done", text: question }, refresh: true };
}
