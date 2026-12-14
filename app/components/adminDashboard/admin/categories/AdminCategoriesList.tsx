import AdminCategoryPanel from "@/app/components/adminDashboard/admin/categories/AdminCategoryPanel";
import EmptyPanel from "@/app/components/global/EmptyPanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "All categories": one panel for each main category, in the order of the API. */
export default function AdminCategoriesList({
  locale,
  tree,
  busy,
  onEdit,
  onAddInside,
}: {
  locale: Locale;
  tree: AdminCategory[];
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
  onAddInside: (main: AdminCategory) => void;
}) {
  const t = useTranslation("categories.list");

  return (
    <section aria-labelledby={ADMIN_CATEGORY_IDS.listTitle} className="flex flex-col gap-4">
      <h2
        id={ADMIN_CATEGORY_IDS.listTitle}
        tabIndex={-1}
        className="scroll-mt-40 font-heading text-[1.45rem] leading-tight font-extrabold text-night-ink [font-stretch:120%]"
      >
        {t.title}
      </h2>
      {tree.length === 0 ? (
        <EmptyPanel title={t.emptyTitle} body={t.emptyText} />
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {tree.map((main) => (
            <AdminCategoryPanel
              key={main.id}
              locale={locale}
              main={main}
              busy={busy}
              onEdit={onEdit}
              onAddInside={onAddInside}
            />
          ))}
        </div>
      )}
    </section>
  );
}
