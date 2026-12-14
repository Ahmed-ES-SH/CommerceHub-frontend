import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { FulfillmentStatus, OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/**
  The one switch of "Cancel and refund" (priority P1, build notes 12). With
  false the row, its dialog and the sentence about cancelling are gone.
*/
export const ADMIN_CAN_CANCEL = true;

/** What "Where the money is now" says; "held" and "stillOwed" are the two kinds of a failed refund. */
export type AdminMoneyState =
  | "nothingYet"
  | "share"
  | "noPayment"
  | "paymentFailed"
  | "returning"
  | "returned"
  | "stillOwed"
  | "held"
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

function rowOf(order: AdminOrderProgress): OrderRow | undefined {
  return ROWS.find(
    (row) =>
      row.order === order.status &&
      row.payment === order.payment_status &&
      (!row.delivery || row.delivery.includes(order.fulfillment_status)),
  );
}

/** A mix of statuses the table does not know offers no cancelling. */
export function adminCancelRow(order: AdminOrderProgress): AdminCancelRow {
  if (!ADMIN_CAN_CANCEL) return "hidden";
  return rowOf(order)?.cancel ?? "hidden";
}

export type AdminOrderMoney = {
  state: AdminMoneyState;
  /** The customer's own money, on its way back or still owed; null in every other state. */
  customerCents: number | null;
  /** What has reached the customer so far, while the refund has not arrived. */
  returnedCents: number | null;
  /** When the seller's share becomes or became available. */
  share: { onHold: boolean; at: string } | null;
  /** When the share and the fee were taken back; null for an order that was never confirmed. */
  takenBackAt: string | null;
};

const REFUND_NOT_ARRIVED: readonly AdminMoneyState[] = ["returning", "stillOwed", "held"];

/** Every amount is the server's. `now` decides only between "On hold until" and "Available since". */
export function adminOrderMoney(order: AdminOrderProgress, now: string): AdminOrderMoney {
  const state = rowOf(order)?.money ?? "unavailable";
  const notArrived = REFUND_NOT_ARRIVED.includes(state);
  return {
    state,
    customerCents: notArrived || state === "returned" ? order.paid_cents : null,
    returnedCents: notArrived ? 0 : null,
    share:
      state === "share" && order.available_at
        ? { onHold: order.available_at > now, at: order.available_at }
        : null,
    takenBackAt: order.reversed_share_cents === null ? null : cancelledAt(order),
  };
}

function cancelledAt(order: AdminOrderProgress): string | null {
  return order.history.find((entry) => entry.axis === "order" && entry.to === "cancelled")?.at ?? null;
}

/** Only a cancelled order that had been confirmed brought its items back to the shelf. */
export function restockedAt(order: AdminOrderProgress): string | null {
  return order.status === "cancelled" && order.reversed_share_cents !== null ? order.restocked_at : null;
}

function alertRank(alert: AdminAlert): number {
  if (alert.state === "resolved") return 2;
  return alert.type === "refund_failed" ? 0 : 1;
}

/** Open alerts first, and among them the failed refund: somebody is still owed money. */
export function sortOrderAlerts(alerts: AdminAlert[]): AdminAlert[] {
  return [...alerts].sort((first, second) => alertRank(first) - alertRank(second));
}
