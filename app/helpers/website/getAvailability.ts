import { mockProducts } from "@/app/lib/website/mockData";
import type { VariantAvailability } from "@/app/lib/website/types";

const variants = new Map(
  mockProducts.flatMap((product) => product.variants).map((variant) => [variant.id, variant]),
);

/** GET /variants/availability?ids=: live stock for cart and checkout. */
export async function getAvailability(variantIds: string[]): Promise<VariantAvailability[]> {
  return variantIds.flatMap((id) => {
    const variant = variants.get(id);
    if (!variant) return [];
    return [{ variant_id: id, available: variant.available, purchasable: variant.available > 0 }];
  });
}
