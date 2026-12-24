import type {
  AdminOrderHistoryEntry,
  OrderHistoryReason,
  OrderPaymentEvent,
} from "@/app/lib/global/orderTypes";
import type { Messages } from "@/app/lib/global/translations";

export type AdminOrderEventKey = keyof Messages["adminOrderDetails"]["timeline"]["events"];

export type AdminOrderEvent = {
  /** The API's number for the changes that one save wrote. */
  id: number;
  key: AdminOrderEventKey;
  at: string;
  /** Who made the change that names the event. */
  actor: Pick<AdminOrderHistoryEntry, "actor_type" | "actor_name">;
  changes: AdminOrderHistoryEntry[];
  /** The message from Stripe behind the changes; null when there was none. */
  payment: OrderPaymentEvent | null;
};

type EventRule = {
  key: AdminOrderEventKey;
  axis: AdminOrderHistoryEntry["axis"];
  to: AdminOrderHistoryEntry["to"];
  from?: AdminOrderHistoryEntry["from"];
  reason?: OrderHistoryReason;
};

/*
  Which change gives an event its name (build notes 12, "Timeline"). The first
  rule that fits wins: what happened to the money comes before the statuses that
  follow from it, and "Order cancelled" before the refund it starts.
*/
const RULES: readonly EventRule[] = [
  { key: "refundReturned", axis: "payment", from: "refunded", to: "refund_failed" },
  { key: "refundFailed", axis: "payment", to: "refund_failed" },
  { key: "refundArrived", axis: "payment", to: "refunded" },
  { key: "paymentFailed", axis: "payment", to: "failed" },
  { key: "wrongAmount", axis: "payment", to: "paid", reason: "AMOUNT_MISMATCH" },
  { key: "paidAfterFailure", axis: "payment", from: "failed", to: "paid", reason: "ORDER_NOT_PAYABLE" },
  { key: "latePayment", axis: "payment", to: "paid", reason: "ORDER_NOT_PAYABLE" },
  { key: "paymentReceived", axis: "payment", to: "paid" },
  { key: "customerCancelled", axis: "order", to: "cancelled", reason: "CUSTOMER_CANCELLED" },
  { key: "vendorCancelled", axis: "order", to: "cancelled", reason: "VENDOR_CANCELLED" },
  { key: "adminCancelled", axis: "order", to: "cancelled", reason: "ADMIN_CANCELLED" },
  { key: "timeRanOut", axis: "order", to: "expired", reason: "SESSION_EXPIRED" },
  { key: "expiredPaymentFailed", axis: "order", to: "expired", reason: "ASYNC_PAYMENT_FAILED" },
  { key: "abandoned", axis: "order", to: "expired", reason: "CUSTOMER_ABANDONED" },
  { key: "storeSuspended", axis: "order", to: "expired", reason: "STORE_SUSPENDED" },
  // The API gives no reason only when the payment page could not be opened.
  { key: "paymentNotStarted", axis: "order", to: "expired" },
  { key: "orderPlaced", axis: "order", to: "pending_payment" },
  { key: "processingStarted", axis: "delivery", to: "processing" },
  { key: "shipped", axis: "delivery", to: "shipped" },
  { key: "delivered", axis: "delivery", to: "delivered" },
  { key: "refundStarted", axis: "payment", to: "refund_pending" },
];

function fits(rule: EventRule, entry: AdminOrderHistoryEntry): boolean {
  return (
    rule.axis === entry.axis &&
    rule.to === entry.to &&
    (!rule.from || rule.from === entry.from) &&
    (!rule.reason || rule.reason === entry.reason)
  );
}

function toEvent(changes: AdminOrderHistoryEntry[]): AdminOrderEvent {
  const rule = RULES.find((candidate) => changes.some((entry) => fits(candidate, entry)));
  const cause = changes.find((entry) => rule && fits(rule, entry)) ?? changes[0];
  return {
    id: cause.save_id,
    key: rule?.key ?? "statusChanged",
    at: cause.at,
    actor: { actor_type: cause.actor_type, actor_name: cause.actor_name },
    changes,
    payment: changes.find((entry) => entry.payment_event)?.payment_event ?? null,
  };
}

/** The history newest first; the changes of one save are one event. */
export function adminOrderEvents(history: AdminOrderHistoryEntry[]): AdminOrderEvent[] {
  const saves = new Map<number, AdminOrderHistoryEntry[]>();
  for (const entry of [...history].sort((first, second) => first.id - second.id)) {
    saves.set(entry.save_id, [...(saves.get(entry.save_id) ?? []), entry]);
  }
  return [...saves.values()].reverse().map(toEvent);
}
