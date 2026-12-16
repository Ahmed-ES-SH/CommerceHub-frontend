import SearchAwning from "@/app/components/website/search/SearchAwning";
import SearchFronts from "@/app/components/website/search/SearchFronts";
import SearchGrid from "@/app/components/website/search/SearchGrid";
import SearchState from "@/app/components/website/search/SearchState";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { searchCatalog, SEARCH_MIN_LENGTH } from "@/app/helpers/website/searchCatalog";
import { parseSearchSort } from "@/app/lib/website/searchSort";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

/** Products per page of the results grid: three rows of four. */
const PER_PAGE = 12;
/** Enough to hold every match on the street in one page, as on the home page. */
const STREET_MATCHES = 96;

type SearchResultsProps = {
  locale: Locale;
  searchParams: PageProps<"/[locale]/search">["searchParams"];
};

function groupByStore(products: ProductCard[]): Record<string, ProductCard[]> {
  const groups: Record<string, ProductCard[]> = {};
  for (const product of products) (groups[product.store.slug] ??= []).push(product);
  return groups;
}

/*
  Reads `?q=`, `?page=`, `?store=` and `?sort=`, then lays out the search:
  the awning with the refine field, one row of store fronts that filters
  the grid, then one page of matching products or a state that says what
  to try next.
*/
export default async function SearchResults({ locale, searchParams }: SearchResultsProps) {
  const params = await searchParams;
  const query = firstValue(params.q).trim();
  const requestedPage = Number.parseInt(firstValue(params.page), 10) || 1;
  const term = query.length >= SEARCH_MIN_LENGTH ? query : "";
  const requestedStore = firstValue(params.store);
  const sort = parseSearchSort(firstValue(params.sort));

  const [home, street, grid, categories] = await Promise.all([
    getHomeData(),
    term ? searchCatalog(term, { perPage: STREET_MATCHES }) : null,
    term
      ? searchCatalog(term, {
          page: requestedPage,
          perPage: PER_PAGE,
          store: requestedStore || undefined,
          sort,
        })
      : null,
    getCategories(),
  ]);
  const hitsByStore = groupByStore(street?.data ?? []);
  const streetTotal = street?.meta.total ?? 0;
  const selectedStore =
    requestedStore &&
    Object.hasOwn(hitsByStore, requestedStore) &&
    hitsByStore[requestedStore].length
      ? requestedStore
      : null;
  const selectedStoreName = selectedStore
    ? (home.stores.find((store) => store.slug === selectedStore)?.name ?? null)
    : null;
  const total = grid?.meta.total ?? 0;

  return (
    <>
      <SearchAwning
        locale={locale}
        query={query}
        term={term}
        total={streetTotal}
        storesWithHits={Object.keys(hitsByStore).length}
        storeCount={home.stores.length}
      />
      {term && (
        <SearchFronts
          locale={locale}
          term={term}
          stores={home.stores}
          hitsByStore={hitsByStore}
          total={streetTotal}
          selectedStore={selectedStore}
          sort={sort}
        />
      )}
      {grid && total > 0 ? (
        <SearchGrid
          locale={locale}
          term={term}
          products={grid.data}
          meta={grid.meta}
          store={selectedStore}
          storeName={selectedStoreName}
          sort={sort}
        />
      ) : (
        <SearchState
          locale={locale}
          query={query}
          term={term}
          featured={home.featured}
          categories={categories}
        />
      )}
    </>
  );
}
