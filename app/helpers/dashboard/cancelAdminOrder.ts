import type { OrderChangeCode } from "@/app/helpers/dashboard/orderChangeCode";
import { sendAdminOrderCancel } from "@/app/helpers/dashboard/sendOrderChange";
import type { AdminOrderOutcome } from "@/app/hooks/dashboard/useAdminOrderQuestion";
import type { ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";

/** The keys of the dialog's texts that say how "Cancel and refund" ended. */
export type CancelClosedText = "done" | "changed" | "noAnswer" | "gone";
export type CancelProblemText = "failed" | "tooMany";

type CancelEnd = ChangeEnd<AdminOrderOutcome<CancelClosedText, CancelProblemText>>;

function failureEnd(code: OrderChangeCode): CancelEnd {
  const closed = (text: CancelClosedText): CancelEnd => ({ outcome: { kind: "closed", text }, refresh: true });
  const error = (text: CancelProblemText): CancelEnd => ({ outcome: { kind: "error", text }, refresh: false });

  switch (code) {
    case "ORDER_NOT_CANCELLABLE":
    case "ILLEGAL_TRANSITION":
      return closed("changed");
    case "NO_ANSWER":
      return closed("noAnswer");
    case "GONE":
      return closed("gone");
    case "DEMO_READ_ONLY":
      return { outcome: { kind: "demo" }, refresh: false };
    case "TOO_MANY":
      return error("tooMany");
    // Nothing was saved. The last two are refusals of the shopper's and the seller's cancelling.
    case "FAILED":
    case "SIGNED_OUT":
    case "ORDER_ALREADY_PAID":
    case "STORE_NOT_WRITABLE":
      return error("failed");
  }
}

/** Cancels a paid order that isn't started, for the admin. It does not throw. */
export async function cancelAdminOrder(orderNumber: string, locale: Locale): Promise<CancelEnd> {
  const answer = await sendAdminOrderCancel(orderNumber, locale);
  return answer.ok ? { outcome: { kind: "closed", text: "done" }, refresh: true } : failureEnd(answer.code);
}
