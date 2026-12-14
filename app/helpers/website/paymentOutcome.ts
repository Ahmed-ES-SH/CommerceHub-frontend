import type {
  OrderStatus,
  PaymentStatus,
  ShopperOrder,
} from "@/app/lib/global/orderTypes";

/*
  The vocabulary of the payment result page, without any sample data: the
  client components read the outcome types and refundViews from here, so no
  sample order travels to the browser.
*/

/** The states the payment result page can show (build notes 03). */
export type PaymentOutcome =
  | "confirmed"
  | "confirming"
  | "takingLonger"
  | "notPaid"
  | "expired"
  | "cancelled"
  | "alreadyPaid"
  | "refunding"
  | "refunded"
  | "refundFailed";

/** The outcomes beside the confirmed one. */
export type PaymentStateView = Exclude<PaymentOutcome, "confirmed">;

/** The views where the money is on its way back to the card. */
export const refundViews: readonly PaymentStateView[] = [
  "refunding",
  "refunded",
  "refundFailed",
];

/*
  What the shopper is told, for every pair of order and payment status. The
  order's own state decides; a refund state answers for itself. The type
  fails when a pair is missing, so every pair is handled on purpose.
*/
const OUTCOMES: Record<OrderStatus, Record<PaymentStatus, PaymentOutcome>> = {
  pending_payment: {
    unpaid: "confirming",
    paid: "confirming",
    failed: "notPaid",
    refund_pending: "refunding",
    refunded: "refunded",
    refund_failed: "refundFailed",
  },
  confirmed: {
    unpaid: "confirming",
    paid: "confirmed",
    failed: "notPaid",
    refund_pending: "refunding",
    refunded: "refunded",
    refund_failed: "refundFailed",
  },
  expired: {
    unpaid: "expired",
    paid: "refunding",
    failed: "expired",
    refund_pending: "refunding",
    refunded: "refunded",
    refund_failed: "refundFailed",
  },
  cancelled: {
    unpaid: "cancelled",
    paid: "refunding",
    failed: "cancelled",
    refund_pending: "refunding",
    refunded: "refunded",
    refund_failed: "refundFailed",
  },
};

/*
  The outcome the shopper is told. Stripe sends the shopper back with
  canceled=1 when they left the payment page without paying; it says that and
  nothing else, so a paid order stays confirmed.
*/
export function outcomeOf(order: ShopperOrder, canceled: boolean): PaymentOutcome {
  if (canceled && order.status === "pending_payment" && order.payment_status === "unpaid") {
    return "notPaid";
  }
  return OUTCOMES[order.status][order.payment_status];
}

/** Only these payment states mean the shopper's card was charged. */
export function moneyWasTaken(paymentStatus: PaymentStatus): boolean {
  return paymentStatus !== "unpaid" && paymentStatus !== "failed";
}
