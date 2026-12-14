import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { adminUsers } from "@/app/lib/dashboard/mockData/adminUsers";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type { AdminAddress, AdminCounts } from "@/app/lib/dashboard/adminTypes";

export async function getAdminCounts(address: AdminAddress = {}): Promise<AdminCounts> {
  // SWAP POINT: GET /admin/counts; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(address);
  if (scenario === "empty") return { stores_total: 0, stores_pending: 0, alerts_open: 0, orders_total: 0, users_total: 0 };
  const alerts = scenario === "no-alerts" ? [] : adminAlerts.filter((alert) => alert.state === "open");
  return {
    stores_total: adminStoreRecords.length,
    stores_pending: adminStoreRecords.filter((store) => store.status === "pending").length,
    alerts_open: alerts.length,
    orders_total: mockOrders.length,
    users_total: adminUsers.length,
  };
}
