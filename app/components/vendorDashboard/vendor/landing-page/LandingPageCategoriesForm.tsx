"use client";

import LandingPageCategoriesField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageCategoriesField";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { StoreCategory } from "@/app/lib/global/storeSections/storePageData";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

/* The fields of the Categories grid (build notes 19). */
export default function LandingPageCategoriesForm({
  form,
  data,
  categories,
  unusedCategories,
  onChange,
}: SectionFormProps<"categories_grid"> & {
  categories: StoreCategory[];
  unusedCategories: CategoryRef[];
}) {
  const t = useTranslation("landingPage.fields");

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.headingOptional}
        value={data.heading}
        limit={storeSectionLimits.categories_grid.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageCategoriesField
        form={form}
        categoryIds={data.category_ids}
        categories={categories}
        unusedCategories={unusedCategories}
        onChange={(category_ids) => onChange({ category_ids })}
      />
    </>
  );
}
