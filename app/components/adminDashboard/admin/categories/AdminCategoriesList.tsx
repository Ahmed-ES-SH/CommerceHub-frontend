import AdminCategoriesNoMatch from "@/app/components/adminDashboard/admin/categories/AdminCategoriesNoMatch";
import AdminCategoryGroup from "@/app/components/adminDashboard/admin/categories/AdminCategoryGroup";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import EmptyPanel from "@/app/components/global/EmptyPanel";
import ListSearchField from "@/app/components/global/ListSearchField";
import { matchingCategories } from "@/app/helpers/dashboard/adminCategorySearch";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* "All categories": the two levels as one list, in the order of the API, with a search in both languages. */
export default function AdminCategoriesList({
  locale,
  tree,
  q,
  busy,
  onEdit,
  onAddInside,
}: {
  locale: Locale;
  tree: AdminCategory[];
  q: string;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
  onAddInside: (main: AdminCategory) => void;
}) {
  const t = useTranslation("categories.list");
  if (tree.length === 0) return <EmptyPanel title={t.emptyTitle} body={t.emptyText} />;
  const shown = matchingCategories(tree, q);

  return (
    <DashboardListFrame
      toolbar={
        <>
          <h2
            id={ADMIN_CATEGORY_IDS.listTitle}
            tabIndex={-1}
            className="me-auto scroll-mt-40 text-[1.25rem] leading-tight font-bold text-night-ink"
          >
            {t.title}
          </h2>
          <ListSearchField
            action={routes.admin.categories(locale)}
            label={t.search}
            className="sm:max-w-80"
          />
        </>
      }
    >
      {shown.length === 0 ? (
        <AdminCategoriesNoMatch locale={locale} q={q} />
      ) : (
        <ul className="divide-y divide-kerb-line border-b border-kerb-line">
          {shown.map((main) => (
            <AdminCategoryGroup
              key={main.id}
              locale={locale}
              main={main}
              busy={busy}
              onEdit={onEdit}
              onAddInside={onAddInside}
            />
          ))}
        </ul>
      )}
    </DashboardListFrame>
  );
}
