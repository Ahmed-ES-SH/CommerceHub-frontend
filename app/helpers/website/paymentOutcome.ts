import type { OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/** What the order's own state means to the shopper. */
export type PaymentOutcome =
  | "confirmed"
  | "confirming"
  | "notPaid"
  | "expired"
  | "cancelled"
  | "refunding"
  | "refunded"
  | "refundFailed";

/**
 * The states the payment result page can show (build notes 03): the outcomes,
 * and what only the page itself finds out while the order waits.
 */
export type PaymentView =
  | PaymentOutcome
  /** The page stopped asking whether the payment arrived. */
  | "takingLonger"
  /** The order waits, but its payment page is closed. */
  | "notPayable"
  /** The order couldn't be cancelled, because it was just paid. */
  | "alreadyPaid";

/** The views beside the confirmed one. */
export type PaymentStateView = Exclude<PaymentView, "confirmed">;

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
export function outcomeOf(
  status: OrderStatus,
  paymentStatus: PaymentStatus,
  canceled: boolean,
): PaymentOutcome {
  if (canceled && status === "pending_payment" && paymentStatus === "unpaid") return "notPaid";
  return OUTCOMES[status][paymentStatus];
}

/** Only these payment states mean the shopper's card was charged. */
export function moneyWasTaken(paymentStatus: PaymentStatus): boolean {
  return paymentStatus !== "unpaid" && paymentStatus !== "failed";
}
