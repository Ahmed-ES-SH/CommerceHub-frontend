import SearchForm from "@/app/components/website/search/SearchForm";
import SearchTryChips from "@/app/components/website/search/SearchTryChips";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { quotedTerm } from "@/app/helpers/website/quotedTerm";
import type { Locale } from "@/app/lib/global/locales";

type SearchAwningProps = {
  locale: Locale;
  /** What the shopper searched for, trimmed. */
  query: string;
  /** `query` once it is long enough to search; "" otherwise. */
  term: string;
  /** Matching products across the street. */
  total: number;
  storesWithHits: number;
  storeCount: number;
};

/*
  The awning over the search page (DESIGN.md, The Awning): the same stripes
  and scallops as the home page, carrying the search as the page heading,
  the exact counts, and the refine field with its "Try" chips.
*/
export default function SearchAwning({
  locale,
  query,
  term,
  total,
  storesWithHits,
  storeCount,
}: SearchAwningProps) {
  const t = getTranslations(locale, "search");
  const common = getTranslations(locale, "common");

  const quoted = quotedTerm(common.search.quote, term);
  const lede = total
    ? formatMessage(t.resultsLede, {
        products: formatPlural(common.store.products, total, locale),
        stores: formatPlural(t.storesOf, storeCount, locale, { matched: formatNumber(storesWithHits, locale) }),
      })
    : t.lede;

  return (
    <div className="awning focus-on-dark z-2 pt-8 pb-6">
      <div className="site-wrap grid grid-cols-[minmax(0,1fr)_minmax(0,470px)] items-end gap-x-14 gap-y-7 max-lg:grid-cols-1">
        <div className="min-w-0">
          <h1 className="text-headline max-w-[24ch] [overflow-wrap:anywhere]">
            {term ? richMessage(t.resultsTitle, { term: quoted }) : t.title}
          </h1>
          <p className="tnum mt-3.5 max-w-[46ch] text-[1.06rem] text-awning-mist">{lede}</p>
        </div>
        <div>
          <SearchForm query={query} />
          <SearchTryChips locale={locale} />
        </div>
      </div>
    </div>
  );
}
