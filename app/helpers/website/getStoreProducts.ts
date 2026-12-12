import {
  byFeatured,
  paginate,
  productsOf,
  storeBySlug,
  toProductCard,
} from "@/app/helpers/website/catalogIndex";
import type { Paginated, ProductCard } from "@/app/lib/website/types";

/** GET /stores/{slug}/products?category=: null when the store does not exist. */
export async function getStoreProducts(
  slug: string,
  options: { category?: string; page?: number } = {},
): Promise<Paginated<ProductCard> | null> {
  if (!storeBySlug.has(slug)) return null;
  const products = productsOf(slug)
    .filter((product) => !options.category || product.category?.slug === options.category)
    .sort(byFeatured)
    .map(toProductCard);
  return paginate(products, options.page);
}
