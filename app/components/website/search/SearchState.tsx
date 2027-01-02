import Link from "next/link";
import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import SearchFeatured from "@/app/components/website/search/SearchFeatured";
import CategoryChips from "@/app/components/website/shared/CategoryChips";
import { countCharacters } from "@/app/helpers/global/countCharacters";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { quotedTerm } from "@/app/helpers/website/quotedTerm";
import { SEARCH_MAX_LENGTH, SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";
import { routes } from "@/app/lib/global/routes";
import type { CategoryRef, ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type SearchStateProps = {
  locale: Locale;
  /** What the shopper searched for, trimmed; "" when nothing was. */
  query: string;
  /** `query` once the search has answered it; "" otherwise. */
  term: string;
  featured: ProductCard[];
  categories: CategoryRef[];
};

/*
  What the results area says when the grid has nothing to show: a dashed
  outline and featured goods for a search with no match, or a plain prompt
  with category chips and featured goods when there is no search yet or the
  term is too short or too long to search.
*/
export default function SearchState({ locale, query, term, featured, categories }: SearchStateProps) {
  const t = getTranslations(locale, "search");
  const quote = getTranslations(locale, "common").search.quote;

  const quoted = (word: string) => quotedTerm(quote, word);
  const suggest = (word: string) => (
    <Link
      href={routes.search(locale, word)}
      className="font-semibold text-awning-cobalt underline underline-offset-4"
    >
      {quoted(word)}
    </Link>
  );
  const values = {
    min: formatPlural(t.minLetters, SEARCH_MIN_LENGTH, locale),
    max: formatNumber(SEARCH_MAX_LENGTH, locale),
    mug: suggest(t.chips.mug),
    tea: suggest(t.chips.tea),
  };

  let copy;
  if (term) copy = t.empty;
  else if (!query) copy = t.idle;
  else if (countCharacters(query) > SEARCH_MAX_LENGTH) copy = t.tooLong;
  else copy = t.short;

  const title = richMessage(copy.title, { term: quoted(query) });
  const bodyText = richMessage(copy.body, values);

  if (term) {
    return (
      <section id="results" aria-labelledby="results-heading" className="scroll-mt-24 pt-8 pb-section">
        <div className="site-wrap">
          <EmptyPanel
            titleId="results-heading"
            title={title}
            body={<span className="block max-w-[54ch]">{bodyText}</span>}
            action={
              <PillLink href={routes.search(locale)} scroll={false} className="mt-4">
                {t.clear}
              </PillLink>
            }
          />
          <SearchFeatured locale={locale} products={featured} />
        </div>
      </section>
    );
  }

  return (
    <section id="results" aria-labelledby="results-heading" className="scroll-mt-24 pt-12 pb-section">
      <div className="site-wrap">
        <h2 id="results-heading" className="text-[1.25rem] font-bold wrap-anywhere">
          {title}
        </h2>
        <p className="mt-1 max-w-[80ch] text-dusk-ink">{bodyText}</p>
        {query && (
          <PillLink href={routes.search(locale)} scroll={false} className="mt-4">
            {t.clear}
          </PillLink>
        )}
        {categories.length > 0 && (
          <div className="mt-5">
            <CategoryChips
              locale={locale}
              label={t.categoriesLabel}
              categories={categories}
              className="flex-wrap max-sm:overflow-x-auto max-sm:[scrollbar-width:none]"
            />
          </div>
        )}
        <SearchFeatured locale={locale} products={featured} />
      </div>
    </section>
  );
}
