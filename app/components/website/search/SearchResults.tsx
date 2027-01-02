import SearchAwning from "@/app/components/website/search/SearchAwning";
import SearchFailure from "@/app/components/website/search/SearchFailure";
import SearchFronts from "@/app/components/website/search/SearchFronts";
import SearchGrid from "@/app/components/website/search/SearchGrid";
import SearchState from "@/app/components/website/search/SearchState";
import { countCharacters } from "@/app/helpers/global/countCharacters";
import { firstValue } from "@/app/helpers/global/firstValue";
import { pageNumber } from "@/app/helpers/website/catalogPage";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { searchCatalog } from "@/app/helpers/website/searchCatalog";
import { SEARCH_MAX_LENGTH, SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";
import { parseSearchSort } from "@/app/lib/website/searchSort";
import type { Locale } from "@/app/lib/global/locales";

type SearchResultsProps = {
  locale: Locale;
  searchParams: PageProps<"/[locale]/search">["searchParams"];
};

/*
  Reads `?q=`, `?page=`, `?store=` and `?sort=`, then lays out the search:
  the awning with the refine field, one row of store fronts that filters
  the grid, then one page of matching products or a state that says what
  to try next. Laravel filters, sorts, counts and pages the matches.
*/
export default async function SearchResults({ locale, searchParams }: SearchResultsProps) {
  const params = await searchParams;
  const query = firstValue(params.q).trim();
  const length = countCharacters(query);
  const searchable = length >= SEARCH_MIN_LENGTH && length <= SEARCH_MAX_LENGTH;
  const requestedStore = firstValue(params.store);
  const page = pageNumber(Number.parseInt(firstValue(params.page), 10));
  const sort = parseSearchSort(firstValue(params.sort));

  const [home, search, categories] = await Promise.all([
    getHomeData(),
    searchable ? searchCatalog({ term: query, store: requestedStore, sort, page }, locale) : null,
    getCategories(),
  ]);
  const found = search?.kind === "ok" ? search : null;
  const failure = search?.kind === "failed" || search?.kind === "tooMany" ? search.kind : null;
  const term = found ? query : "";
  const selected = found?.stores.find((store) => store.slug === requestedStore) ?? null;

  let resultsArea;
  if (failure) {
    resultsArea = <SearchFailure reason={failure} />;
  } else if (found && found.products.length > 0) {
    resultsArea = (
      <SearchGrid
        locale={locale}
        term={term}
        products={found.products}
        meta={found.meta}
        store={selected?.slug ?? null}
        storeName={selected?.name ?? null}
        sort={sort}
      />
    );
  } else {
    resultsArea = (
      <SearchState
        locale={locale}
        query={query}
        term={term}
        featured={home.featured}
        categories={categories ?? []}
      />
    );
  }

  return (
    <>
      <SearchAwning
        locale={locale}
        query={query}
        term={term}
        total={found?.allTotal ?? 0}
        storesWithHits={found?.stores.length ?? 0}
        storeCount={found?.openStores ?? 0}
      />
      {found && (
        <SearchFronts
          locale={locale}
          term={term}
          matched={found.stores}
          street={home.stores}
          total={found.allTotal}
          selectedStore={selected?.slug ?? null}
          sort={sort}
        />
      )}
      {resultsArea}
    </>
  );
}
