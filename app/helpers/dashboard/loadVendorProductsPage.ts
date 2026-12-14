import {
  getVendorProducts,
  type VendorProductFilters,
  type VendorProductList,
} from "@/app/helpers/dashboard/getVendorProducts";

export type VendorProductsPageResult = { ok: true; list: VendorProductList } | { ok: false };

/*
  The list of products for the page, answering { ok: false } when the call
  fails, so the page shows its load-error panel and never an empty shelf.

  SWAP POINT: with the API, a failed GET /vendor/products becomes { ok: false }
  here and the two review names below go. Review states: "?mock=failed" and
  "?mock=loading" (the skeleton stays on screen for a moment).
*/
export async function loadVendorProductsPage(
  filters: VendorProductFilters,
  scenario: string,
): Promise<VendorProductsPageResult> {
  if (scenario === "failed") return { ok: false };
  if (scenario === "loading") {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  try {
    return { ok: true, list: await getVendorProducts(filters, scenario) };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
