import { mockProducts } from "@/app/lib/global/mockData";
import type { VariantAvailability } from "@/app/lib/global/catalogTypes";

const variants = new Map(
  mockProducts.flatMap((product) => product.variants).map((variant) => [variant.id, variant]),
);

/** SWAP POINT: GET /variants/availability?ids= for live stock at the API boundary. */
export async function getAvailability(variantIds: string[]): Promise<VariantAvailability[]> {
  return variantIds.flatMap((id) => {
    const variant = variants.get(id);
    if (!variant) return [];
    return [{ variant_id: id, available: variant.available, purchasable: variant.available > 0 }];
  });
}
