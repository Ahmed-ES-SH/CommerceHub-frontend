import { countInside } from "@/app/helpers/dashboard/adminCategoryTree";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "6 main categories" and "17 inside them". Hidden categories count too, because the list shows them. */
export default function AdminCategoriesCounts({ locale, tree }: { locale: Locale; tree: AdminCategory[] }) {
  const t = useTranslation("categories.counts");

  return (
    <div className="tnum flex flex-wrap items-baseline gap-x-6 gap-y-2 font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:118%]">
      <p className="text-night-ink">{formatPlural(t.main, tree.length, locale)}</p>
      <p className="text-dusk-ink">{formatPlural(t.inside, countInside(tree), locale)}</p>
    </div>
  );
}
