"use client";

import LandingPageAnnouncement from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageAnnouncement";
import LandingPageCategoryOption from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageCategoryOption";
import LandingPageItemGroup from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageItemGroup";
import LandingPageUnusedCategory from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageUnusedCategory";
import { itemActionId, itemGroupId } from "@/app/helpers/dashboard/landingPageFocus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { localizedCategoryName } from "@/app/helpers/global/localizedCategoryName";
import { useSectionItems } from "@/app/hooks/dashboard/useSectionItems";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { StoreCategory } from "@/app/lib/global/storeSections/storePageData";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const FIELD = "category_ids";
const limit = storeSectionLimits.categories_grid.category_ids;

/*
  The categories in which the store has active products (build notes 19).
  The page shows them in the order they were ticked. A chosen category that
  has no products any more is hidden there, so it stands below with a way to
  remove it and can't be ticked again.
*/
export default function LandingPageCategoriesField({
  form,
  categoryIds,
  categories,
  unusedCategories,
  onChange,
}: {
  form: SectionFormFields;
  categoryIds: string[];
  /** The store's categories with active products. */
  categories: StoreCategory[];
  unusedCategories: CategoryRef[];
  onChange: (categoryIds: string[]) => void;
}) {
  const t = useTranslation("landingPage.categories");
  const items = useTranslation("landingPage.items");
  const locale = useLocale();
  const list = useSectionItems(form.sectionId, FIELD, categoryIds.length);
  const full = categoryIds.length >= limit;
  const unusedIds = categoryIds.filter(
    (id) => !categories.some((category) => category.id === id),
  );

  const without = (id: string) => categoryIds.filter((chosen) => chosen !== id);

  function unusedName(id: string): string {
    const category = unusedCategories.find((candidate) => candidate.id === id);
    return category ? localizedCategoryName(locale, category) : t.deleted;
  }

  function removeUnused(id: string, index: number) {
    onChange(without(id));
    list.itemRemoved(unusedName(id), [
      itemActionId(form.sectionId, `${FIELD}.${index}`, "remove"),
      itemActionId(form.sectionId, `${FIELD}.${index - 1}`, "remove"),
      itemGroupId(form.sectionId, FIELD),
    ]);
  }

  return (
    <LandingPageItemGroup
      form={form}
      field={FIELD}
      label={t.label}
      counter={formatMessage(items.chosen, {
        count: formatNumber(categoryIds.length, locale),
        total: formatNumber(limit, locale),
      })}
    >
      {categories.length === 0 ? (
        <p className="m-0 text-[0.95rem] text-dusk-ink">{t.empty}</p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {categories.map((category) => {
            const checked = categoryIds.includes(category.id);
            return (
              <LandingPageCategoryOption
                key={category.id}
                name={localizedCategoryName(locale, category)}
                checked={checked}
                disabled={form.disabled || (full && !checked)}
                onToggle={() =>
                  onChange(checked ? without(category.id) : [...categoryIds, category.id])
                }
              />
            );
          })}
        </ul>
      )}
      {unusedIds.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {unusedIds.map((id, index) => (
            <LandingPageUnusedCategory
              key={id}
              buttonId={itemActionId(form.sectionId, `${FIELD}.${index}`, "remove")}
              name={unusedName(id)}
              disabled={form.disabled}
              onRemove={() => removeUnused(id, index)}
            />
          ))}
        </ul>
      )}
      <p role="status" className="m-0 text-[0.9rem] text-dusk-ink empty:hidden">
        {full && formatMessage(t.full, { count: formatNumber(categoryIds.length, locale) })}
      </p>
      <LandingPageAnnouncement announcement={list.announcement} />
    </LandingPageItemGroup>
  );
}
