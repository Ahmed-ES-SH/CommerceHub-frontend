import PillLink from "@/app/components/global/PillLink";
import { categoryName } from "@/app/helpers/website/categoryName";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type CategoryChipsProps = {
  locale: Locale;
  /** What the group of links is for, spoken before them. */
  label: string;
  categories: CategoryRef[];
  /** Adds a first chip that clears the filter, e.g. "All stores". */
  allLabel?: string;
  /** The ?category= slug in the URL, or null for every store. Leave it out where nothing is filtered. */
  selected?: string | null;
  /** How the row wraps or scrolls. */
  className?: string;
};

/*
  Category chips that lead to the /stores directory. Each chip is a link that
  sets ?category= (the URL is the source of truth). Chips are small Night Ink
  line pills; the selected one takes the studio's selected state (DESIGN.md,
  Inputs): a Night Ink fill and a marigold border.
*/
export default function CategoryChips({
  locale,
  label,
  categories,
  allLabel,
  selected,
  className = "flex-wrap",
}: CategoryChipsProps) {
  const directory = routes.stores(locale);
  // On the directory itself a chip only swaps the rows, so the page stays put.
  const filtersThisPage = selected !== undefined;
  const chips: { slug: string | null; label: string }[] = categories.map((category) => ({
    slug: category.slug,
    label: categoryName(locale, category),
  }));
  if (allLabel) chips.unshift({ slug: null, label: allLabel });

  return (
    <nav aria-label={label} className="min-w-0">
      <ul className={cn("flex gap-2", className)}>
        {chips.map((chip) => {
          const current = chip.slug === selected;
          return (
            <li key={chip.slug ?? "all"}>
              <PillLink
                variant="lineSmall"
                href={chip.slug ? `${directory}?category=${encodeURIComponent(chip.slug)}` : directory}
                scroll={!filtersThisPage}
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
  );
}
