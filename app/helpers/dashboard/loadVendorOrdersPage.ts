import {
  getVendorOrders,
  type VendorOrderFilters,
  type VendorOrderList,
} from "@/app/helpers/dashboard/getVendorOrders";

export type VendorOrdersPageResult = { ok: true; list: VendorOrderList } | { ok: false };

/*
  The list of orders for the page, answering { ok: false } when the call
  fails, so the page shows its load-error panel and never an empty list.

  SWAP POINT: with the API, a failed GET /vendor/orders becomes { ok: false }
  here and the two review names below go. Review states: "?mock=failed",
  "?mock=loading" (the skeleton stays for a moment), "?mock=empty" (no orders
  yet) and "?mock=no-results" (the filters match nothing).
*/
export async function loadVendorOrdersPage(
  filters: VendorOrderFilters,
  scenario: string,
): Promise<VendorOrdersPageResult> {
  if (scenario === "failed") return { ok: false };
  if (scenario === "loading") {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  try {
    return { ok: true, list: await getVendorOrders(filters, scenario) };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
