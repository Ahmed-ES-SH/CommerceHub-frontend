import AdminCategoryEditButton from "@/app/components/adminDashboard/admin/categories/AdminCategoryEditButton";
import AdminCategoryHiddenBadge from "@/app/components/adminDashboard/admin/categories/AdminCategoryHiddenBadge";
import AdminCategoryName from "@/app/components/adminDashboard/admin/categories/AdminCategoryName";
import { categoryLanguages } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  One category of the second level. On a phone its two names stand above each
  other, with the number and "Edit" at the end; wider, the names stand apart.
*/
export default function AdminCategoryRow({
  locale,
  category,
  busy,
  onEdit,
}: {
  locale: Locale;
  category: AdminCategory;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
}) {
  const t = useTranslation("categories.counts");
  const [own, other] = categoryLanguages(locale);

  return (
    <li
      className={cn(
        "grid flex-1 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 py-3 sm:grid-cols-[fit-content(60%)_auto_minmax(0,1fr)_auto]",
        category.is_active ? "text-night-ink" : "text-dusk-ink",
      )}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
        <AdminCategoryName category={category} language={own} className="font-bold" />
        {!category.is_active && <AdminCategoryHiddenBadge />}
      </div>
      <p className="tnum text-[0.9rem] text-dusk-ink max-sm:row-span-2">
        <span aria-hidden="true">{formatNumber(category.product_count, locale)}</span>
        <span className="sr-only">{formatPlural(t.products, category.product_count, locale)}</span>
      </p>
      <AdminCategoryName
        category={category}
        language={other}
        className="font-semibold max-sm:col-start-1 max-sm:row-start-2 max-sm:justify-self-start sm:justify-self-end"
      />
      <div className="max-sm:col-start-3 max-sm:row-span-2 max-sm:row-start-1">
        <AdminCategoryEditButton locale={locale} category={category} busy={busy} onEdit={onEdit} />
      </div>
    </li>
  );
}
