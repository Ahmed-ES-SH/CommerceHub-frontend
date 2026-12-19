import AdminCategoryRow from "@/app/components/adminDashboard/admin/categories/AdminCategoryRow";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One main category and, as a list of its own, the categories inside it. */
export default function AdminCategoryGroup({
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
    <li>
      <AdminCategoryRow locale={locale} category={main} titleId={titleId} busy={busy} onEdit={onEdit} />
      {main.children.length > 0 ? (
        <ul aria-labelledby={titleId} className="divide-y divide-kerb-line border-t border-kerb-line">
          {main.children.map((category) => (
            <li key={category.id}>
              <AdminCategoryRow locale={locale} category={category} busy={busy} onEdit={onEdit} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-kerb-line py-2 ps-4 sm:ps-14">
          <p className="text-sm text-dusk-ink">{t.nothingInside}</p>
          <PillButton
            id={ADMIN_CATEGORY_IDS.addInside(main.id)}
            variant="lineSmall"
            aria-haspopup="dialog"
            disabled={busy}
            onClick={() => onAddInside(main)}
            aria-describedby={titleId}
            className="min-h-11"
          >
            {t.addHere}
          </PillButton>
        </div>
      )}
    </li>
  );
}
