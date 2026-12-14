import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminCategories } from "@/app/lib/dashboard/mockData/adminCategories";
import type { AdminAddress, AdminCategory } from "@/app/lib/dashboard/adminTypes";

export async function getAdminCategories(address: AdminAddress = {}): Promise<AdminCategory[]> {
  // SWAP POINT: GET /admin/categories; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  return (await adminReadScenario(address)) === "empty" ? [] : adminCategories;
}
