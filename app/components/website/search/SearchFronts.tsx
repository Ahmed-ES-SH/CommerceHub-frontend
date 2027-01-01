import { Check } from "lucide-react";
import Link from "next/link";
import StoreName from "@/app/components/global/StoreName";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";
import type { MatchingStore } from "@/app/helpers/website/searchCatalog";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { SearchSort } from "@/app/lib/website/searchSort";

type SearchFrontsProps = {
  locale: Locale;
  term: string;
  /** Every store with a match for `term`, most matches first. */
  matched: MatchingStore[];
  /** The stores on the street, in its order: those without a match stand closed. */
  street: StoreRef[];
  /** Every match on the street, before any store filter. */
  total: number;
  /** The store whose front filters the grid, or null for every store. */
  selectedStore: string | null;
  sort?: SearchSort;
};

const FRONT = "flex h-16 flex-col justify-center gap-0.5 rounded-t-lg px-3";
const COUNT_LINE = "tnum flex items-center justify-between gap-1 text-[0.8rem] leading-tight";

/*
  One row of small store fronts on the search page: first each store with a
  match, carrying its count and filtering the grid below. Stores with nothing
  keep their shutter down and do not link; with nothing anywhere the row is
  hidden from assistive tech because the state below says it in words.
*/
export default function SearchFronts({
  locale,
  term,
  matched,
  street,
  total,
  selectedStore,
  sort,
}: SearchFrontsProps) {
  const t = getTranslations(locale, "search").fronts;
  const hasMatches = total > 0;
  const allSelected = !selectedStore;
  const matchedSlugs = new Set(matched.map((store) => store.slug));
  const closed = street.filter((store) => !matchedSlugs.has(store.slug));

  return (
    <nav
      aria-label={t.label}
      aria-hidden={hasMatches ? undefined : true}
      className="site-wrap mt-12"
    >
      <ul
        tabIndex={hasMatches ? undefined : -1}
        className="flex gap-2 overflow-x-auto pt-1 [scrollbar-width:none]"
      >
        {hasMatches && (
          <li className="min-w-[136px] flex-1">
            <Link
              href={routes.search(locale, term, { sort })}
              scroll={false}
              aria-current={allSelected ? "true" : undefined}
              className={cn(
                FRONT,
                "border-2 border-night-ink bg-canvas-white text-night-ink focus-visible:-outline-offset-4",
                allSelected && "ring-3 ring-inset ring-marigold",
              )}
            >
              <span className="block truncate text-[0.9rem] font-bold">{t.all}</span>
              <span className={COUNT_LINE}>
                <span>{formatNumber(total, locale)}</span>
                {allSelected && <Check aria-hidden="true" strokeWidth={3} className="size-3.5 shrink-0" />}
              </span>
            </Link>
          </li>
        )}

        {matched.map((store) => {
          const selected = selectedStore === store.slug;
          return (
            <li key={store.slug} className="min-w-[136px] flex-1" style={storeThemeStyle(store.theme)}>
              <Link
                href={routes.search(locale, term, { store: store.slug, sort })}
                scroll={false}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  FRONT,
                  "bg-store text-store-on focus-visible:-outline-offset-4",
                  selected && "ring-3 ring-inset ring-marigold",
                )}
              >
                <StoreName store={store} role="productTag" className="block truncate" />
                <span className={COUNT_LINE}>
                  <span>{formatPlural(t.matches, store.matches, locale)}</span>
                  {selected && <Check aria-hidden="true" strokeWidth={3} className="size-3.5 shrink-0" />}
                </span>
              </Link>
            </li>
          );
        })}

        {closed.map((store) => (
          <li key={store.slug} className="min-w-[136px] flex-1" style={storeThemeStyle(store.theme)}>
            <div className={cn(FRONT, "shutter-slats px-2")}>
              <span className="flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-md bg-night-ink px-1.5 py-1 text-canvas-white">
                <StoreName store={store} role="productTag" className="block truncate" />
                <span className="tnum text-[0.8rem] leading-tight">{t.noMatch}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="kerb -mx-2.5" />
    </nav>
  );
}
