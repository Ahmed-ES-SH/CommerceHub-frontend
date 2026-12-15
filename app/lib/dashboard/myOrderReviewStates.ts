import type {
  FulfillmentStatus,
  OrderHistoryEntry,
  OrderStatus,
  OrderTotals,
  PaymentStatus,
  ShopperOrder,
  StoreStatus,
} from "@/app/lib/global/orderTypes";

/*
  Sample orders for the review states (?mock=, development only). Each sample
  carries a short history that agrees with the statuses beside it: an order
  that never took money never shows "Payment received" (build notes 18).
*/

export type MyOrderReviewSample = {
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  history: OrderHistoryEntry[];
  totals?: OrderTotals;
  coupon_code?: string;
  store_status?: StoreStatus;
};

const PLACED_AT = "2026-12-12T15:12:00Z";
const PAID_AT = "2026-12-12T15:15:00Z";
const ENDED_AT = "2026-12-12T15:45:00Z";
const LATE_AT = "2026-12-12T15:52:00Z";
const LATE_REFUND_AT = "2026-12-12T15:53:00Z";
const FAILED_AT = "2026-12-12T15:20:00Z";
const READY_AT = "2026-12-12T18:00:00Z";
const SHIPPED_AT = "2026-12-13T09:30:00Z";
const DELIVERED_AT = "2026-12-14T11:05:00Z";
const CANCELLED_AT = "2026-12-13T10:00:00Z";
const REFUND_AT = "2026-12-13T10:20:00Z";
const RESERVED_UNTIL = "2026-12-12T15:45:00Z";

const placed: OrderHistoryEntry = {
  axis: "order", from: null, to: "pending_payment", actor_type: "customer", reason: null, at: PLACED_AT,
};
const paid: OrderHistoryEntry = {
  axis: "payment", from: "unpaid", to: "paid", actor_type: "stripe", reason: null, at: PAID_AT,
};
const confirmed: OrderHistoryEntry = {
  axis: "order", from: "pending_payment", to: "confirmed", actor_type: "system", reason: null, at: PAID_AT,
};
const processing: OrderHistoryEntry = {
  axis: "delivery", from: "unfulfilled", to: "processing", actor_type: "vendor", reason: null, at: READY_AT,
};
const shipped: OrderHistoryEntry = {
  axis: "delivery", from: "processing", to: "shipped", actor_type: "vendor", reason: null, at: SHIPPED_AT,
};
const delivered: OrderHistoryEntry = {
  axis: "delivery", from: "shipped", to: "delivered", actor_type: "vendor", reason: null, at: DELIVERED_AT,
};
const paymentFailed: OrderHistoryEntry = {
  axis: "payment", from: "unpaid", to: "failed", actor_type: "stripe", reason: "ASYNC_PAYMENT_FAILED", at: FAILED_AT,
};
const ended: OrderHistoryEntry = {
  axis: "order", from: "pending_payment", to: "expired", actor_type: "system", reason: "SESSION_EXPIRED", at: ENDED_AT,
};
const paidLate: OrderHistoryEntry = {
  axis: "payment", from: "unpaid", to: "paid", actor_type: "stripe", reason: "ORDER_NOT_PAYABLE", at: LATE_AT,
};
const refundStartedLate: OrderHistoryEntry = {
  axis: "payment", from: "paid", to: "refund_pending", actor_type: "system", reason: "ORDER_NOT_PAYABLE", at: LATE_REFUND_AT,
};
const refunded: OrderHistoryEntry = {
  axis: "payment", from: "refund_pending", to: "refunded", actor_type: "stripe", reason: null, at: REFUND_AT,
};
const customerCancelled: OrderHistoryEntry = {
  axis: "order", from: "confirmed", to: "cancelled", actor_type: "customer", reason: "CUSTOMER_CANCELLED", at: CANCELLED_AT,
};
const customerRefundStarted: OrderHistoryEntry = {
  axis: "payment", from: "paid", to: "refund_pending", actor_type: "customer", reason: "CUSTOMER_CANCELLED", at: CANCELLED_AT,
};
const vendorCancelled: OrderHistoryEntry = {
  axis: "order", from: "confirmed", to: "cancelled", actor_type: "vendor", reason: "VENDOR_CANCELLED", at: CANCELLED_AT,
};
const vendorRefundStarted: OrderHistoryEntry = {
  axis: "payment", from: "paid", to: "refund_pending", actor_type: "vendor", reason: "VENDOR_CANCELLED", at: CANCELLED_AT,
};
const refundFailed: OrderHistoryEntry = {
  axis: "payment", from: "refund_pending", to: "refund_failed", actor_type: "stripe", reason: null, at: REFUND_AT,
};

const waitingPayment: MyOrderReviewSample = {
  status: "pending_payment",
  payment_status: "unpaid",
  fulfillment_status: "unfulfilled",
  history: [placed],
};

const SAMPLES: Record<string, MyOrderReviewSample> = {
  "waiting-payment": waitingPayment,
  // The dialog must be openable, so this state waits for payment too.
  "cancel-already-paid": waitingPayment,
  "confirmed-not-started": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed],
  },
  "confirmed-processing": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "processing",
    history: [placed, paid, confirmed, processing],
  },
  "confirmed-shipped": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "shipped",
    history: [placed, paid, confirmed, processing, shipped],
  },
  "confirmed-delivered": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "delivered",
    history: [placed, paid, confirmed, processing, shipped, delivered],
  },
  "expired-unpaid": {
    status: "expired",
    payment_status: "failed",
    fulfillment_status: "unfulfilled",
    history: [placed, paymentFailed, ended],
  },
  "expired-refund-pending": {
    status: "expired",
    payment_status: "refund_pending",
    fulfillment_status: "unfulfilled",
    history: [placed, ended, paidLate, refundStartedLate],
  },
  "expired-refunded": {
    status: "expired",
    payment_status: "refunded",
    fulfillment_status: "unfulfilled",
    history: [placed, ended, paidLate, refundStartedLate, refunded],
  },
  "cancelled-refund-pending": {
    status: "cancelled",
    payment_status: "refund_pending",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed, customerCancelled, customerRefundStarted],
  },
  "cancelled-refunded": {
    status: "cancelled",
    payment_status: "refunded",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed, customerCancelled, customerRefundStarted, refunded],
  },
  "refund-failed": {
    status: "cancelled",
    payment_status: "refund_failed",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed, vendorCancelled, vendorRefundStarted, refundFailed],
  },
  "store-unavailable": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed],
    store_status: "suspended",
  },
  "with-coupon": {
    status: "confirmed",
    payment_status: "paid",
    fulfillment_status: "unfulfilled",
    history: [placed, paid, confirmed],
    coupon_code: "KILN10",
    totals: {
      subtotal_cents: 8600,
      discount_cents: 860,
      shipping_cents: 1500,
      tax_cents: 1084,
      grand_total_cents: 10324,
    },
  },
};

export function findReviewSample(scenario: string): MyOrderReviewSample | undefined {
  return Object.hasOwn(SAMPLES, scenario) ? SAMPLES[scenario] : undefined;
}

/** The sample on top of the real order, with every date taken from its own history. */
export function applyReviewSample(order: ShopperOrder, sample: MyOrderReviewSample): ShopperOrder {
  return {
    ...order,
    status: sample.status,
    payment_status: sample.payment_status,
    fulfillment_status: sample.fulfillment_status,
    totals: sample.totals ?? order.totals,
    coupon_code: sample.coupon_code ?? order.coupon_code,
    store: { ...order.store, status: sample.store_status ?? order.store.status },
    reserved_until: sample.status === "pending_payment" ? RESERVED_UNTIL : null,
    paid_at: eventTime(sample.history, "payment", "paid"),
    refunded_at: eventTime(sample.history, "payment", "refunded"),
    shipped_at: eventTime(sample.history, "delivery", "shipped"),
    delivered_at: eventTime(sample.history, "delivery", "delivered"),
    history: sample.history,
  };
}

function eventTime(history: OrderHistoryEntry[], axis: OrderHistoryEntry["axis"], to: string): string | null {
  return history.findLast((entry) => entry.axis === axis && entry.to === to)?.at ?? null;
}
