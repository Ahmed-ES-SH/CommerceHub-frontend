import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { SAMPLE_NOW } from "@/app/lib/dashboard/vendorConstants";

function linkedAlert(order: (typeof mockOrders)[number]): AdminAlert | null {
  const alert = order.linked_alert;
  if (!alert || alert.created_at > SAMPLE_NOW) return null;
  return {
    id: alert.id,
    type: alert.type,
    state: alert.state,
    order_number: order.number,
    store: { id: order.store.id, slug: order.store.slug, name: order.store.name },
    customer: { ...order.customer },
    amount_cents: order.paid_amount_cents,
    order_total_cents: alert.type === "auto_refund_amount_mismatch" ? order.totals.grand_total_cents : null,
    late_by_minutes: latePaymentMinutes(order),
    refund_pending: refundIsPending(order),
    created_at: alert.created_at,
    resolved_by: alert.resolved_by ?? null,
    resolved_at: alert.resolved_at ?? null,
    resolution_note: alert.resolution_note ?? null,
  };
}

const linkedAlerts: AdminAlert[] = mockOrders.flatMap((order) => {
  const alert = linkedAlert(order);
  return alert ? [alert] : [];
});

type RelatedAlertSeed = Pick<AdminAlert, "id" | "type" | "state" | "created_at" | "resolved_at"> & {
  resolved_by?: string | null;
};

function expiryTime(order: (typeof mockOrders)[number]): string | null {
  return order.history.find((entry) => entry.axis === "order" && entry.to === "expired")?.at ?? null;
}

function latePaymentMinutes(order: (typeof mockOrders)[number]): number | null {
  const expiredAt = expiryTime(order);
  if (!expiredAt || !order.paid_at) return null;
  return Math.round((new Date(order.paid_at).getTime() - new Date(expiredAt).getTime()) / 60000);
}

function refundIsPending(order: (typeof mockOrders)[number]): boolean | null {
  if (!order.history.some((entry) => entry.axis === "payment" && entry.to === "refund_pending")) return null;
  return order.payment_status === "refund_pending";
}

function relatedAlert(orderNumber: string, seed: RelatedAlertSeed): AdminAlert {
  const order = mockOrders.find((candidate) => candidate.number === orderNumber);
  if (!order) throw new Error(`Unknown sample alert order: ${orderNumber}`);
  return {
    ...seed,
    order_number: order.number,
    store: { id: order.store.id, slug: order.store.slug, name: order.store.name },
    customer: { ...order.customer },
    amount_cents: order.paid_amount_cents,
    order_total_cents: seed.type === "auto_refund_amount_mismatch" ? order.totals.grand_total_cents : null,
    late_by_minutes: latePaymentMinutes(order),
    refund_pending: refundIsPending(order),
    resolved_by: resolvedBy(seed),
    resolution_note: seed.resolved_at ? "Compared the order with the payment event." : null,
  };
}

function resolvedBy(seed: RelatedAlertSeed): string | null {
  if (!seed.resolved_at) return null;
  return seed.resolved_by === undefined ? "Sara Nabil" : seed.resolved_by;
}

const additionalAlerts: AdminAlert[] = [
  relatedAlert("CH-000125", {
    id: "alt-webhook-open", type: "webhook_processing_failed", state: "open",
    created_at: "2026-12-12T10:10:00Z", resolved_at: null,
  }),
  relatedAlert("CH-000124", {
    id: "alt-webhook-resolved", type: "webhook_processing_failed", state: "resolved",
    created_at: "2026-12-12T08:30:00Z", resolved_at: "2026-12-12T11:00:00Z",
  }),
  relatedAlert("CH-000118", {
    id: "alt-118-resolved-example", type: "auto_refund_amount_mismatch", state: "resolved",
    created_at: "2026-12-11T08:30:00Z", resolved_at: "2026-12-11T11:00:00Z",
    resolved_by: null,
  }),
];

export const adminAlerts: AdminAlert[] = [...linkedAlerts, ...additionalAlerts].sort(
  (first, second) => second.created_at.localeCompare(first.created_at),
);
