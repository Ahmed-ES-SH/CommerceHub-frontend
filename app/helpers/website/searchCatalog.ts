import { matchesSearch, paginate, toProductCard } from "@/app/helpers/website/catalogIndex";
import { mockProducts } from "@/app/lib/website/mockData";
import type { Paginated, ProductCard } from "@/app/lib/website/types";

/** The API rejects shorter queries (GET /search, q: minLength 2). */
export const SEARCH_MIN_LENGTH = 2;

/** GET /search?q=: products across every store, in street order. */
export async function searchCatalog(
  query: string,
  options: { page?: number; perPage?: number } = {},
): Promise<Paginated<ProductCard>> {
  const term = query.trim();
  const hits = term.length < SEARCH_MIN_LENGTH ? [] : mockProducts.filter((p) => matchesSearch(p, term));
  return paginate(hits.map(toProductCard), options.page, options.perPage);
}
