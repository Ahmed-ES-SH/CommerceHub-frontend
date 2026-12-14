import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  One product of the store (build notes 6): the form's record.
*/

export type VendorProductLoad =
  | { ok: true; product: VendorProduct | null }
  | { ok: false };

/**
  GET /vendor/products/{id}: the product, or null when the store has no such
  one. The sample switch "?mock=failed" fails the call and "?mock=loading"
  keeps it waiting, so both review states can be seen.

  SWAP POINT: replace the body with the API call and report its failure.
*/
export async function getVendorProduct(
  productId: string,
  scenario = "normal",
): Promise<VendorProductLoad> {
  if (await scenarioFails(scenario)) return { ok: false };
  try {
    const product = copperKettleProducts().find((candidate) => candidate.id === productId);
    return { ok: true, product: product ?? null };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
