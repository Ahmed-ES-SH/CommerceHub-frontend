import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  One product of the store (build notes 6): the form's record.
*/

/** GET /vendor/products/{id}: the product, or null when the store has no such one. */
export async function getVendorProduct(productId: string): Promise<VendorProduct | null> {
  const product = copperKettleProducts().find((candidate) => candidate.id === productId);
  return product ?? null;
}
