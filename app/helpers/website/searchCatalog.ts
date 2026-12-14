import { matchesSearch, paginate, toProductCard } from "@/app/helpers/website/catalogIndex";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import { mockProducts } from "@/app/lib/global/mockData";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";

/** The API rejects shorter queries (GET /search, q: minLength 2). */
export const SEARCH_MIN_LENGTH = 2;

/** GET /search?q=: products across every open store, in street order. */
export async function searchCatalog(
  query: string,
  options: { page?: number; perPage?: number } = {},
): Promise<Paginated<ProductCard>> {
  const term = query.trim();
  const hits = term.length < SEARCH_MIN_LENGTH
    ? []
    : mockProducts.filter((p) => matchesSearch(p, term) && isStoreOpen(p.store_slug));
  return paginate(hits.map(toProductCard), options.page, options.perPage);
}
