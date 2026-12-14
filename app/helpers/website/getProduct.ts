import { findProduct, storeBySlug, storeRef } from "@/app/helpers/website/catalogIndex";
import { isStoreHidden, unavailableStore } from "@/app/helpers/website/unavailableStore";
import type { ProductPage, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}/products/{productSlug}: null when the product or the
 * store is unknown. A suspended store answers { unavailable: true, store }
 * first, so its product pages show Store unavailable and not a missing
 * product. A store that waits for review or was rejected answers null,
 * like an address that doesn't exist.
 */
export async function getProduct(
  storeSlug: string,
  productSlug: string,
): Promise<ProductPage | UnavailableStore | null> {
  const store = storeBySlug.get(storeSlug);
  if (!store) return null;
  if (isStoreHidden(store)) return null;
  const unavailable = unavailableStore(store);
  if (unavailable) return unavailable;
  const product = findProduct(storeSlug, productSlug);
  if (!product) return null;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    images: product.images,
    variants: product.variants,
    icon: product.icon,
    store: { ...storeRef(store), description: store.description },
  };
}
