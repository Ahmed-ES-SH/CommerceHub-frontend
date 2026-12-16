import CategoryChips from "@/app/components/website/shared/CategoryChips";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type HomeCategoriesProps = { locale: Locale; categories: CategoryRef[] };

/*
  The way in by category, under the street: one row of chips to the store
  directory. On phones the row runs to the screen's edges and scrolls
  sideways, so it costs one line.
*/
export default function HomeCategories({ locale, categories }: HomeCategoriesProps) {
  const { label } = getTranslations(locale, "home").categories;

  return (
    <div className="site-wrap mt-7 flex items-center gap-4 max-sm:mt-5">
      <span aria-hidden="true" className="shrink-0 font-semibold max-sm:hidden">
        {label}
      </span>
      <CategoryChips
        locale={locale}
        label={label}
        categories={categories}
        className="max-sm:-mx-[18px] max-sm:-my-1.5 max-sm:overflow-x-auto max-sm:px-[18px] max-sm:py-1.5 max-sm:[scrollbar-width:none] sm:flex-wrap"
      />
    </div>
  );
}
