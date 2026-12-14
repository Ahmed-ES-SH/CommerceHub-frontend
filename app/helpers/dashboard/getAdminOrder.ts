import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { demoSafeOrder } from "@/app/helpers/dashboard/adminOrderViews";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { toAdminOrder } from "@/app/helpers/global/orderViews";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type { AdminAddress, AdminScenario } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

export async function getAdminOrder(orderNumber: string, address: AdminAddress = {}): Promise<AdminOrder | null> {
  // SWAP POINT: GET /admin/orders/{orderNumber}; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(address);
  if (scenario === "empty") return null;
  const record = mockOrders.find((order) => order.number === orderNumber);
  if (!record) return null;
  const order = withRelatedAlert(toAdminOrder(record), scenario);
  return scenario === "demo" ? demoSafeOrder(order) : order;
}

function withRelatedAlert(order: AdminOrder, scenario: AdminScenario): AdminOrder {
  let expectedState: "open" | "resolved" | null = null;
  if (scenario === "no-alerts") expectedState = "resolved";
  if (scenario === "no-resolved") expectedState = "open";
  if (order.linked_alert && (!expectedState || order.linked_alert.state === expectedState)) return order;
  const alert = adminAlerts.find((candidate) =>
    candidate.order_number === order.number && (!expectedState || candidate.state === expectedState),
  );
  if (!alert) return { ...order, linked_alert: null };
  return {
    ...order,
    linked_alert: {
      id: alert.id,
      type: alert.type,
      state: alert.state,
      created_at: alert.created_at,
      resolved_by: alert.resolved_by ?? undefined,
      resolved_at: alert.resolved_at ?? undefined,
      resolution_note: alert.resolution_note ?? undefined,
    },
  };
}
