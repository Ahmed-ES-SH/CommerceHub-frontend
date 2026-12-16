import SearchPagination from "@/app/components/website/search/SearchPagination";
import SearchSort from "@/app/components/website/search/SearchSort";
import ProductCard from "@/app/components/global/ProductCard";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { Paginated, ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";
import type { SearchSort as SearchSortValue } from "@/app/lib/website/searchSort";

type SearchGridProps = {
  locale: Locale;
  term: string;
  products: ProductCardData[];
  meta: Paginated<ProductCardData>["meta"];
  /** The store filtering the grid, or null when every store shows. */
  store: string | null;
  storeName: string | null;
  sort?: SearchSortValue;
};

/*
  One page of matches with its toolbar: the heading and count, the sort
  control, then product cards with the store tag on each well and
  "excl. tax" on each price, and the page links.
*/
export default function SearchGrid({
  locale,
  term,
  products,
  meta,
  store,
  storeName,
  sort,
}: SearchGridProps) {
  const messages = getTranslations(locale, "search");
  const t = messages.results;
  const pages =
    meta.last_page > 1
      ? ` ${formatMessage(t.page, {
          page: formatNumber(meta.current_page, locale),
          pages: formatNumber(meta.last_page, locale),
        })}`
      : "";
  const lede = storeName
    ? `${formatPlural(messages.fronts.matches, meta.total, locale)}.${pages}`
    : `${t.lede}${pages}`;

  return (
    <section id="results" aria-labelledby="results-heading" className="scroll-mt-24 pt-7 pb-section">
      <div className="site-wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h2 id="results-heading" className="text-[1.25rem] font-bold">
              {storeName ? richMessage(t.atStore, { store: <bdi>{storeName}</bdi> }) : t.title}
            </h2>
            <p className="mt-1 text-dusk-ink" aria-live="polite">
              {lede}
            </p>
          </div>
          <SearchSort term={term} store={store} sort={sort} />
        </div>
        <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              href={routes.product(locale, product.store.slug, product.slug)}
            />
          ))}
        </div>
        <SearchPagination
          locale={locale}
          term={term}
          current={meta.current_page}
          last={meta.last_page}
          store={store}
          sort={sort}
        />
      </div>
    </section>
  );
}
