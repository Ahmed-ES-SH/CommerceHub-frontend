import {
  byFeatured,
  paginate,
  productsOf,
  toProductCard,
} from "@/app/helpers/website/catalogIndex";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";
import { UNSUBSCRIBE_SHELF_SIZE } from "@/app/lib/website/unsubscribe";

/**
 * GET /stores/{slug}/products?category=: null when the store does not exist
 * and when it cannot sell: its goods are not shown (build notes 15).
 */
export async function getStoreProducts(
  slug: string,
  options: { category?: string; page?: number } = {},
): Promise<Paginated<ProductCard> | null> {
  if (!isStoreOpen(slug)) return null;
  const products = productsOf(slug)
    .filter((product) => !options.category || product.category?.slug === options.category)
    .sort(byFeatured)
    .map(toProductCard);
  return paginate(products, options.page);
}

/** The first four goods that can be bought on the store's unsubscribe shelf (build notes 21). */
export async function shelfProducts(storeSlug: string): Promise<ProductCard[]> {
  const page = await getStoreProducts(storeSlug);
  return (page?.data ?? [])
    .filter((product) => product.default_variant_id !== null)
    .slice(0, UNSUBSCRIBE_SHELF_SIZE);
}
