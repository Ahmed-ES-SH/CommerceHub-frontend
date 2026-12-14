import AdminCategoryBand from "@/app/components/adminDashboard/admin/categories/AdminCategoryBand";
import AdminCategoryRow from "@/app/components/adminDashboard/admin/categories/AdminCategoryRow";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One main category with the categories inside it. */
export default function AdminCategoryPanel({
  locale,
  main,
  busy,
  onEdit,
  onAddInside,
}: {
  locale: Locale;
  main: AdminCategory;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
  onAddInside: (main: AdminCategory) => void;
}) {
  const t = useTranslation("categories.list");
  const titleId = `category-title-${main.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white"
    >
      <AdminCategoryBand locale={locale} main={main} titleId={titleId} busy={busy} onEdit={onEdit} />
      {main.children.length > 0 ? (
        <ul className="flex flex-1 flex-col divide-y divide-kerb-line px-5 max-sm:px-4">
          {main.children.map((category) => (
            <AdminCategoryRow key={category.id} locale={locale} category={category} busy={busy} onEdit={onEdit} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-1 flex-col items-start justify-center gap-4 p-5 max-sm:p-4">
          <p className="text-dusk-ink">{t.nothingInside}</p>
          <PillButton
            variant="line"
            disabled={busy}
            onClick={() => onAddInside(main)}
            aria-describedby={titleId}
            className="min-h-11"
          >
            {t.addHere}
          </PillButton>
        </div>
      )}
    </article>
  );
}
