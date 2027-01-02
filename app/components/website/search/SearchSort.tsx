"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import { SEARCH_SORTS, type SearchSort as SearchSortValue } from "@/app/lib/website/searchSort";

type SearchSortProps = {
  term: string;
  /** The selected store's slug, or null when every store shows. */
  store: string | null;
  sort?: SearchSortValue;
};

/*
  The order control above the results grid. The address stays the source
  of truth; changing the order goes back to the first page.
*/
export default function SearchSort({ term, store, sort }: SearchSortProps) {
  const locale = useLocale();
  const t = useTranslation("search.sort");
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="search-sort" className="text-[0.9rem] font-semibold text-dusk-ink">
        {t.label}
      </label>
      <span className="relative">
        <select
          id="search-sort"
          value={sort ?? ""}
          onChange={(event) => {
            router.replace(
              routes.search(locale, term, {
                store: store ?? undefined,
                sort: event.target.value || undefined,
              }),
              { scroll: false },
            );
          }}
          className="h-11 appearance-none rounded-full border-2 border-night-ink bg-canvas-white ps-4 pe-9 text-[0.95rem] font-semibold text-night-ink"
        >
          <option value="">{t.closest}</option>
          {SEARCH_SORTS.map((value) => (
            <option key={value} value={value}>
              {t[value]}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-3 my-auto size-4"
        />
      </span>
    </div>
  );
}
