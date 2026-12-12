import Link from "next/link";
import PillLink from "@/app/components/website/shared/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { SEARCH_MIN_LENGTH } from "@/app/helpers/website/searchCatalog";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

type SearchStateProps = {
  locale: Locale;
  /** What the shopper searched for, trimmed; "" when nothing was. */
  query: string;
  /** `query` once it is long enough to search; "" otherwise. */
  term: string;
};

/*
  What the grid says when it has nothing to show (DESIGN.md, Empty state):
  a dashed outline naming what happened, broader words to try as links, and
  "Clear search" once there is something to clear.
*/
export default function SearchState({ locale, query, term }: SearchStateProps) {
  const t = getTranslations(locale, "search");
  const quote = getTranslations(locale, "common").search.quote;

  const quoted = (word: string) => <bdi>{formatMessage(quote, { term: word })}</bdi>;
  const suggest = (word: string) => (
    <Link href={routes.search(locale, word)} className="font-semibold text-awning-cobalt underline underline-offset-4">
      {quoted(word)}
    </Link>
  );
  const values = {
    min: formatPlural(t.minLetters, SEARCH_MIN_LENGTH, locale),
    mug: suggest(t.chips.mug),
    tea: suggest(t.chips.tea),
  };

  let copy;
  if (term) copy = t.empty;
  else if (query) copy = t.short;
  else copy = t.idle;

  return (
    <section id="results" aria-labelledby="results-heading" className="scroll-mt-20 pt-16 pb-28 max-sm:pt-12 max-sm:pb-21">
      <div className="site-wrap">
        <div className="rounded-[14px] border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
          <h2 id="results-heading" className="mb-1.5 text-[1.25rem] font-bold">
            {richMessage(copy.title, { term: quoted(query) })}
          </h2>
          <p className="max-w-[54ch] text-dusk-ink">{richMessage(copy.body, values)}</p>
          {query && (
            <PillLink href={routes.search(locale)} scroll={false} className="mt-4">
              {t.clear}
            </PillLink>
          )}
        </div>
      </div>
    </section>
  );
}
