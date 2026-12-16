import { matchesSearch, paginate, toProductCard } from "@/app/helpers/website/catalogIndex";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import { mockProducts } from "@/app/lib/global/mockData";
import type { SearchSort } from "@/app/lib/website/searchSort";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";

/** The API rejects shorter queries (GET /search, q: minLength 2). */
export const SEARCH_MIN_LENGTH = 2;

/** GET /search?q=: products across every open store, in street order. */
export async function searchCatalog(
  query: string,
  options: { page?: number; perPage?: number; store?: string; sort?: SearchSort } = {},
): Promise<Paginated<ProductCard>> {
  const term = query.trim();
  const cards =
    term.length < SEARCH_MIN_LENGTH
      ? []
      : mockProducts
          .filter((product) => matchesSearch(product, term) && isStoreOpen(product.store_slug))
          .map(toProductCard);
  const storeHits = options.store ? cards.filter((card) => card.store.slug === options.store) : [];
  const matching = storeHits.length ? storeHits : cards;
  const sort = options.sort;
  const sorted = sort
    ? [...matching].sort((a, b) =>
        sort === "price_asc"
          ? a.price_from_cents - b.price_from_cents
          : b.price_from_cents - a.price_from_cents,
      )
    : matching;
  return paginate(sorted, options.page, options.perPage);
}
