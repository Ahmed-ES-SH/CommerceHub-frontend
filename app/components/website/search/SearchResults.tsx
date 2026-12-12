import SearchAwning from "@/app/components/website/search/SearchAwning";
import SearchGrid from "@/app/components/website/search/SearchGrid";
import SearchState from "@/app/components/website/search/SearchState";
import SearchStreet from "@/app/components/website/search/SearchStreet";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { searchCatalog, SEARCH_MIN_LENGTH } from "@/app/helpers/website/searchCatalog";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductCard } from "@/app/lib/website/types";

/** Products per page of the results grid: three rows of four. */
const PER_PAGE = 12;
/** Enough to hold every match on the street in one page, as on the home page. */
const STREET_MATCHES = 96;

type SearchResultsProps = {
  locale: Locale;
  searchParams: PageProps<"/[locale]/search">["searchParams"];
};

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function groupByStore(products: ProductCard[]): Record<string, ProductCard[]> {
  const groups: Record<string, ProductCard[]> = {};
  for (const product of products) (groups[product.store.slug] ??= []).push(product);
  return groups;
}

/*
  Reads `?q=` and `?page=`, then lays out the search: the awning with the
  refine field, the street with every store's front (stores with nothing
  shuttered), then one page of matching products or a state that says what
  to try next.
*/
export default async function SearchResults({ locale, searchParams }: SearchResultsProps) {
  const params = await searchParams;
  const query = firstValue(params.q).trim();
  const requestedPage = Number.parseInt(firstValue(params.page), 10) || 1;
  const term = query.length >= SEARCH_MIN_LENGTH ? query : "";

  const [home, street, grid] = await Promise.all([
    getHomeData(),
    term ? searchCatalog(term, { perPage: STREET_MATCHES }) : null,
    term ? searchCatalog(term, { page: requestedPage, perPage: PER_PAGE }) : null,
  ]);
  const hitsByStore = groupByStore(street?.data ?? []);
  const total = grid?.meta.total ?? 0;

  return (
    <>
      <SearchAwning
        locale={locale}
        query={query}
        term={term}
        total={total}
        storesWithHits={Object.keys(hitsByStore).length}
        storeCount={home.stores.length}
      />
      <SearchStreet
        stores={home.stores}
        windows={home.windows}
        term={term}
        hitsByStore={hitsByStore}
        defaultOpen={home.street_open}
      />
      {grid && total > 0 ? (
        <SearchGrid locale={locale} term={term} products={grid.data} meta={grid.meta} />
      ) : (
        <SearchState locale={locale} query={query} term={term} />
      )}
    </>
  );
}
