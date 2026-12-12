import PillLink from "@/app/components/website/shared/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/website/routes";
import type { CategoryRef } from "@/app/lib/website/types";

type StoresFilterProps = {
  locale: Locale;
  categories: CategoryRef[];
  /** The ?category= slug in the URL, or null for every store. */
  selected: string | null;
  /** The count line at the end of the row ("6 stores"). */
  status?: string;
};

/*
  Category chips above the directory. Each chip is a link that sets
  ?category= (the URL is the source of truth) and goes back to page 1.
  Unselected chips are small Night Ink line pills; the selected one takes
  the studio's selected state (DESIGN.md, Inputs): a Night Ink fill and a
  marigold border.
*/
export default function StoresFilter({ locale, categories, selected, status }: StoresFilterProps) {
  const t = getTranslations(locale, "directory").filter;
  const base = routes.stores(locale);
  const chips = [
    { slug: null, label: t.all },
    ...categories.map((category) => ({ slug: category.slug, label: category.name })),
  ];

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <nav aria-label={t.label}>
        <ul className="flex flex-wrap gap-2">
          {chips.map((chip) => {
            const current = chip.slug === selected;
            return (
              <li key={chip.slug ?? "all"}>
                <PillLink
                  variant="lineSmall"
                  href={chip.slug ? `${base}?category=${encodeURIComponent(chip.slug)}` : base}
                  scroll={false}
                  aria-current={current ? "page" : undefined}
                  className={cn(current && "border-marigold bg-night-ink text-canvas-white hover:bg-night-ink")}
                >
                  <bdi>{chip.label}</bdi>
                </PillLink>
              </li>
            );
          })}
        </ul>
      </nav>
      {status && (
        <p role="status" className="tnum text-[0.92rem] text-dusk-ink">
          {status}
        </p>
      )}
    </div>
  );
}
