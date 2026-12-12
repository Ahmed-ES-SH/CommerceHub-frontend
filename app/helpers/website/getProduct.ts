import { findProduct, storeBySlug, storeRef } from "@/app/helpers/website/catalogIndex";
import type { ProductPage } from "@/app/lib/website/types";

/** GET /stores/{slug}/products/{productSlug}: null when either is unknown. */
export async function getProduct(
  storeSlug: string,
  productSlug: string,
): Promise<ProductPage | null> {
  const store = storeBySlug.get(storeSlug);
  const product = findProduct(storeSlug, productSlug);
  if (!store || !product) return null;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    images: product.images,
    variants: product.variants,
    icon: product.icon,
    store: storeRef(store),
  };
}
