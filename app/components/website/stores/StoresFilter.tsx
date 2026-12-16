import CategoryChips from "@/app/components/website/shared/CategoryChips";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";

type StoresFilterProps = {
  locale: Locale;
  categories: CategoryRef[];
  /** The ?category= slug in the URL, or null for every store. */
  selected: string | null;
  /** The count line at the end of the row ("6 stores"). */
  status?: string;
};

// The category chips above the directory, with the live count at the end. A
// chip goes back to page 1.
export default function StoresFilter({ locale, categories, selected, status }: StoresFilterProps) {
  const t = getTranslations(locale, "directory").filter;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <CategoryChips
        locale={locale}
        label={t.label}
        categories={categories}
        allLabel={t.all}
        selected={selected}
      />
      {status && (
        <p role="status" className="tnum text-[0.92rem] text-dusk-ink">
          {status}
        </p>
      )}
    </div>
  );
}
