import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { OrderHistoryEntry, OrderHistoryReason } from "@/app/lib/global/orderTypes";
import type { Messages } from "@/app/lib/global/translations";

export type AdminOrderEventKey = keyof Messages["adminOrderDetails"]["timeline"]["events"];

export type AdminOrderEvent = {
  key: AdminOrderEventKey;
  at: string;
  /** Who made the change that names the event. */
  actor: Pick<OrderHistoryEntry, "actor_type" | "actor_name">;
  changes: OrderHistoryEntry[];
  fromStripe: boolean;
};

type EventRule = {
  key: AdminOrderEventKey;
  axis: OrderHistoryEntry["axis"];
  to: OrderHistoryEntry["to"];
  reason?: OrderHistoryReason;
};

/*
  Which change gives a moment its name (build notes 12, "Timeline"). The
  first rule that fits wins: what Stripe said comes before the statuses that
  follow from it, and "Order cancelled" before the refund it starts.
*/
const RULES: readonly EventRule[] = [
  { key: "refundFailed", axis: "payment", to: "refund_failed" },
  { key: "refundArrived", axis: "payment", to: "refunded" },
  { key: "paymentFailed", axis: "payment", to: "failed" },
  { key: "paymentReceived", axis: "payment", to: "paid" },
  { key: "customerCancelled", axis: "order", to: "cancelled", reason: "CUSTOMER_CANCELLED" },
  { key: "vendorCancelled", axis: "order", to: "cancelled", reason: "VENDOR_CANCELLED" },
  { key: "adminCancelled", axis: "order", to: "cancelled", reason: "ADMIN_CANCELLED" },
  { key: "mismatchCancelled", axis: "order", to: "cancelled", reason: "AMOUNT_MISMATCH" },
  { key: "timeRanOut", axis: "order", to: "expired", reason: "SESSION_EXPIRED" },
  { key: "expiredPaymentFailed", axis: "order", to: "expired", reason: "ASYNC_PAYMENT_FAILED" },
  { key: "abandoned", axis: "order", to: "expired", reason: "CUSTOMER_ABANDONED" },
  { key: "storeSuspended", axis: "order", to: "expired", reason: "STORE_SUSPENDED" },
  { key: "orderPlaced", axis: "order", to: "pending_payment" },
  { key: "processingStarted", axis: "delivery", to: "processing" },
  { key: "shipped", axis: "delivery", to: "shipped" },
  { key: "delivered", axis: "delivery", to: "delivered" },
  { key: "refundStarted", axis: "payment", to: "refund_pending" },
];

const STRIPE_EVENTS: ReadonlySet<AdminOrderEventKey> = new Set([
  "paymentReceived",
  "latePayment",
  "wrongAmount",
  "paymentFailed",
  "timeRanOut",
  "expiredPaymentFailed",
  "refundArrived",
  "refundFailed",
]);

function fits(rule: EventRule, entry: OrderHistoryEntry): boolean {
  return (
    rule.axis === entry.axis && rule.to === entry.to && (!rule.reason || rule.reason === entry.reason)
  );
}

/** A payment is a normal one, one that came after the order expired, or one of another amount. */
function paymentKey(order: AdminOrderProgress, paidAt: string): AdminOrderEventKey {
  const expired = order.history.some(
    (entry) => entry.axis === "order" && entry.to === "expired" && entry.at <= paidAt,
  );
  if (expired) return "latePayment";
  return order.paid_cents === order.total_cents ? "paymentReceived" : "wrongAmount";
}

function orderEvent(order: AdminOrderProgress, changes: OrderHistoryEntry[]): AdminOrderEvent {
  const rule = RULES.find((candidate) => changes.some((entry) => fits(candidate, entry)));
  const cause = changes.find((entry) => rule && fits(rule, entry)) ?? changes[0];
  const named = rule?.key ?? "statusChanged";
  const key = named === "paymentReceived" ? paymentKey(order, cause.at) : named;
  return {
    key,
    at: cause.at,
    actor: { actor_type: cause.actor_type, actor_name: cause.actor_name },
    changes,
    fromStripe: STRIPE_EVENTS.has(key),
  };
}

/** The history newest first; changes of the same moment are one event. */
export function adminOrderEvents(order: AdminOrderProgress): AdminOrderEvent[] {
  const moments = new Map<string, OrderHistoryEntry[]>();
  for (const entry of order.history) {
    moments.set(entry.at, [...(moments.get(entry.at) ?? []), entry]);
  }
  return [...moments.entries()]
    .sort(([first], [second]) => second.localeCompare(first))
    .map(([, changes]) => orderEvent(order, changes));
}
