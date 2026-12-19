import { demoSafeResolution } from "@/app/helpers/dashboard/adminAlertDemo";
import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { demoSafeOrder } from "@/app/helpers/dashboard/adminOrderViews";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { toAdminOrder } from "@/app/helpers/global/orderViews";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAddress, AdminAlert, AdminScenario } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

export type AdminOrderAnswer = {
  /** The whole order, for server components only. */
  order: AdminOrder;
  /** The part of it that client components may receive. */
  progress: AdminOrderProgress;
  alerts: AdminAlert[];
};

export async function getAdminOrder(
  orderNumber: string,
  address: AdminAddress = {},
): Promise<AdminOrderAnswer | null> {
  // SWAP POINT: GET /admin/orders/{orderNumber}; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  // The planned answer does not list the order's alerts or the reason of a failed refund yet (build notes 12).
  const scenario = await adminReadScenario(address);
  if (scenario === "empty") return null;
  const record = mockOrders.find((candidate) => candidate.number === orderNumber);
  if (!record) return null;
  const fullOrder = toAdminOrder(record);
  const order = scenario === "demo" ? demoSafeOrder(fullOrder) : fullOrder;
  return { order, progress: orderProgress(order), alerts: orderAlerts(order, scenario) };
}

function orderProgress(order: AdminOrder): AdminOrderProgress {
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    payment_status: order.payment_status,
    fulfillment_status: order.fulfillment_status,
    placed_at: order.placed_at,
    paid_at: order.paid_at,
    coupon_code: order.coupon_code,
    platform_fee_cents: order.platform_fee_cents,
    vendor_share_cents: order.vendor_share_cents,
    reversed_share_cents: order.reversed_share_cents,
    available_at: order.available_at,
    restocked_at: order.restocked_at,
    items: order.items,
    // The timeline names the store for the seller, so the seller's own name stays here.
    history: order.history.map((entry) =>
      entry.actor_type === "vendor" ? { ...entry, actor_name: undefined } : entry,
    ),
    customer_name: order.customer.name,
    store_name: order.store.name,
    total_cents: order.totals.grand_total_cents,
    paid_cents: order.paid_amount_cents,
    refund_failure_reason: order.payment_event?.failure_reason ?? order.linked_alert?.reason ?? null,
  };
}

function orderAlerts(order: AdminOrder, scenario: AdminScenario): AdminAlert[] {
  return adminAlerts
    .filter((alert) => alert.order_number === order.number)
    .filter((alert) => scenario !== "no-alerts" || alert.state === "resolved")
    .filter((alert) => scenario !== "no-resolved" || alert.state === "open")
    .map((alert) => ({
      ...alert,
      // The page and its dialog never show the email, so it does not leave the server.
      customer: { id: order.customer.id, name: order.customer.name, email: "" },
      ...(scenario === "demo" ? demoSafeResolution(alert) : {}),
    }));
}
