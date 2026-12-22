import SearchAwning from "@/app/components/website/search/SearchAwning";
import SearchFronts from "@/app/components/website/search/SearchFronts";
import SearchGrid from "@/app/components/website/search/SearchGrid";
import SearchState from "@/app/components/website/search/SearchState";
import { firstValue } from "@/app/helpers/global/firstValue";
import { pageNumber } from "@/app/helpers/website/catalogPage";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { searchCatalog } from "@/app/helpers/website/searchCatalog";
import { SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";
import { parseSearchSort, type SearchSort } from "@/app/lib/website/searchSort";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type SearchResultsProps = {
  locale: Locale;
  searchParams: PageProps<"/[locale]/search">["searchParams"];
};

function groupByStore(products: ProductCard[]): Record<string, ProductCard[]> {
  const groups: Record<string, ProductCard[]> = {};
  for (const product of products) (groups[product.store.slug] ??= []).push(product);
  return groups;
}

function sortProducts(products: ProductCard[], sort?: SearchSort): ProductCard[] {
  if (!sort) return products;
  return [...products].sort((a, b) =>
    sort === "price_asc"
      ? a.price_from_cents - b.price_from_cents
      : b.price_from_cents - a.price_from_cents,
  );
}

/*
  Reads `?q=`, `?page=`, `?store=` and `?sort=`, then lays out the search:
  the awning with the refine field, one row of store fronts that filters
  the grid, then one page of matching products or a state that says what
  to try next. GET /api/search accepts only `q` and `page`, so store
  filtering, store hit counts and sorting apply to the returned page.
*/
export default async function SearchResults({ locale, searchParams }: SearchResultsProps) {
  const params = await searchParams;
  const query = firstValue(params.q).trim();
  const requestedPage = pageNumber(Number.parseInt(firstValue(params.page), 10));
  const term = query.length >= SEARCH_MIN_LENGTH ? query : "";
  const requestedStore = firstValue(params.store);
  const sort = parseSearchSort(firstValue(params.sort));

  const [home, search, categories] = await Promise.all([
    getHomeData(),
    term ? searchCatalog(term, requestedPage) : null,
    getCategories(),
  ]);
  const hitsByStore = groupByStore(search?.data ?? []);
  const streetTotal = search?.meta.total ?? 0;
  const selectedStore =
    requestedStore &&
    Object.hasOwn(hitsByStore, requestedStore) &&
    hitsByStore[requestedStore].length
      ? requestedStore
      : null;
  const selectedStoreName = selectedStore
    ? (home.stores.find((store) => store.slug === selectedStore)?.name ?? null)
    : null;
  const matching = selectedStore ? hitsByStore[selectedStore] : (search?.data ?? []);
  const products = sortProducts(matching, sort);
  const gridMeta =
    search && selectedStore ? { ...search.meta, total: products.length } : search?.meta;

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
      {search && gridMeta && products.length > 0 ? (
        <SearchGrid
          locale={locale}
          term={term}
          products={products}
          meta={gridMeta}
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
