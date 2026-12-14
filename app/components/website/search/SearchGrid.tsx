import SearchPagination from "@/app/components/website/search/SearchPagination";
import ProductCard from "@/app/components/website/shared/ProductCard";
import SectionHead from "@/app/components/website/shared/SectionHead";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { Paginated, ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";

type SearchGridProps = {
  locale: Locale;
  term: string;
  products: ProductCardData[];
  meta: Paginated<ProductCardData>["meta"];
};

/*
  One page of matches (DESIGN.md, Grids): product cards with the store tag
  on each well and "excl. tax" on each price, then the page links.
*/
export default function SearchGrid({ locale, term, products, meta }: SearchGridProps) {
  const t = getTranslations(locale, "search").results;
  const pages =
    meta.last_page > 1
      ? ` ${formatMessage(t.page, {
          page: formatNumber(meta.current_page, locale),
          pages: formatNumber(meta.last_page, locale),
        })}`
      : "";

  return (
    <section id="results" aria-labelledby="results-heading" className="scroll-mt-20 pt-28 pb-28 max-sm:pt-21 max-sm:pb-21">
      <div className="site-wrap">
        <SectionHead id="results-heading" title={t.title} lede={`${t.lede}${pages}`} />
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
        <SearchPagination locale={locale} term={term} current={meta.current_page} last={meta.last_page} />
      </div>
    </section>
  );
}
