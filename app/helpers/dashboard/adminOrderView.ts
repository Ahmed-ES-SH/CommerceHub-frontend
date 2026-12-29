import type {
  AdminOrder,
  FulfillmentStatus,
  OrderAlert,
  OrderStanding,
  OrderStatus,
  PaymentStatus,
} from "@/app/lib/global/orderTypes";

/** The order number in the heading takes the focus when "Cancel and refund" has worked. */
export const ADMIN_ORDER_TITLE_ID = "admin-order-title";

/**
 * What "Where the money is now" says. A failed refund is "held" or "stillOwed"
 * while its alert is open, and "refundFailed" after that.
 */
export type AdminMoneyState =
  | "nothingYet"
  | "share"
  | "noPayment"
  | "paymentFailed"
  | "returning"
  | "returned"
  | "refundStopped"
  | "stillOwed"
  | "held"
  | "refundFailed"
  | "unavailable";

/** The cancel row: the button, the sentence that it is too late, or nothing. */
export type AdminCancelRow = "offered" | "started" | "hidden";

type OrderRow = {
  order: OrderStatus;
  payment: PaymentStatus;
  /** Left out when the delivery makes no difference. */
  delivery?: readonly FulfillmentStatus[];
  money: AdminMoneyState;
  cancel: AdminCancelRow;
};

/* The table "Order details by status" of build notes 12, row by row. */
const ROWS: readonly OrderRow[] = [
  { order: "pending_payment", payment: "unpaid", money: "nothingYet", cancel: "hidden" },
  { order: "confirmed", payment: "paid", delivery: ["unfulfilled"], money: "share", cancel: "offered" },
  { order: "confirmed", payment: "paid", delivery: ["processing", "shipped", "delivered"], money: "share", cancel: "started" },
  { order: "expired", payment: "unpaid", money: "noPayment", cancel: "hidden" },
  { order: "expired", payment: "failed", money: "paymentFailed", cancel: "hidden" },
  { order: "expired", payment: "refund_pending", money: "returning", cancel: "hidden" },
  { order: "expired", payment: "refunded", money: "returned", cancel: "hidden" },
  { order: "expired", payment: "refund_failed", money: "stillOwed", cancel: "hidden" },
  { order: "cancelled", payment: "refund_pending", money: "returning", cancel: "hidden" },
  { order: "cancelled", payment: "refunded", money: "returned", cancel: "hidden" },
  { order: "cancelled", payment: "refund_failed", money: "held", cancel: "hidden" },
];

function rowOf(order: OrderStanding): OrderRow | undefined {
  return ROWS.find(
    (row) =>
      row.order === order.status &&
      row.payment === order.payment_status &&
      (!row.delivery || row.delivery.includes(order.fulfillment_status)),
  );
}

/** A mix of statuses the table does not know offers no cancelling. */
export function adminCancelRow(order: OrderStanding): AdminCancelRow {
  return rowOf(order)?.cancel ?? "hidden";
}

export type AdminOrderMoney = {
  state: AdminMoneyState;
  /** The customer's own money, on its way back or still owed; null in every other state. */
  customerCents: number | null;
  /** What has reached the customer so far, while the refund has not arrived. */
  returnedCents: number | null;
  /** The seller's share and the platform's fee as they stand now. */
  shareCents: number;
  feeCents: number;
  /** When the seller's share becomes or became available. */
  share: { onHold: boolean; at: string } | null;
  /** What was taken back from the seller; null when the sale was never credited or still stands. */
  takenBack: { cents: number; at: string } | null;
};

/**
 * Resolving a failed refund ends the automatic requests for it. A payment that
 * is still `refund_pending` then isn't on its way: somebody has to check.
 */
export function refundWasStopped({ payment_status, alerts }: Pick<AdminOrder, "payment_status" | "alerts">): boolean {
  return (
    payment_status === "refund_pending" &&
    alerts.some((alert) => alert.type === "refund_failed" && alert.state === "resolved")
  );
}

const REFUND_NOT_ARRIVED: readonly AdminMoneyState[] = ["returning", "stillOwed", "held"];

/*
  Only an open alert lets the page say that the money is still owed. Once it is
  resolved the customer may have been paid by hand, which CommerceHub can't see.
*/
function moneyState(order: AdminOrder): AdminMoneyState {
  if (refundWasStopped(order)) return "refundStopped";
  const state = rowOf(order)?.money ?? "unavailable";
  if (state !== "stillOwed" && state !== "held") return state;
  const open = order.alerts.some((alert) => alert.type === "refund_failed" && alert.state === "open");
  return open ? state : "refundFailed";
}

/** Every amount is the server's. `now` decides only between "On hold until" and "Available since". */
export function adminOrderMoney(order: AdminOrder, now: number): AdminOrderMoney {
  const state = moneyState(order);
  const notArrived = REFUND_NOT_ARRIVED.includes(state);
  // The money may have reached the customer, so no "returned so far" is claimed for these.
  const unconfirmed = state === "refundStopped" || state === "refundFailed";
  // The API names a fee and a share for every order, but money moved only if the sale was credited.
  const credited = order.available_at !== null;
  const { reversed_share_cents: reversedCents, reversed_at: reversedAt } = order;
  const takenBack = reversedCents === null || !reversedAt ? null : { cents: reversedCents, at: reversedAt };

  return {
    state,
    customerCents: notArrived || unconfirmed || state === "returned" ? order.paid_amount_cents : null,
    returnedCents: notArrived ? 0 : null,
    shareCents: credited ? order.vendor_share_cents - (reversedCents ?? 0) : 0,
    feeCents: credited && !takenBack ? order.platform_fee_cents : 0,
    share:
      state === "share" && order.available_at
        ? { onHold: Date.parse(order.available_at) > now, at: order.available_at }
        : null,
    takenBack,
  };
}

/** Only a cancelled order that had been confirmed brought its items back to the shelf. */
export function restockedAt(order: AdminOrder): string | null {
  return order.status === "cancelled" && order.reversed_share_cents !== null ? order.restocked_at : null;
}

/** How long after the order expired its payment arrived; null unless the payment came late. */
export function lateByMinutes({ expired_at, paid_at }: AdminOrder): number | null {
  if (!expired_at || !paid_at) return null;
  const late = Date.parse(paid_at) - Date.parse(expired_at);
  return late < 0 ? null : Math.max(1, Math.round(late / 60_000));
}

function alertRank(alert: OrderAlert): number {
  if (alert.state === "resolved") return 2;
  return alert.type === "refund_failed" ? 0 : 1;
}

/** Open alerts first, and among them the failed refund: somebody is still owed money. */
export function sortOrderAlerts(alerts: OrderAlert[]): OrderAlert[] {
  return [...alerts].sort((first, second) => alertRank(first) - alertRank(second));
}
