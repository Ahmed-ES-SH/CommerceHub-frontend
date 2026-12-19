import AdminCategoryCount from "@/app/components/adminDashboard/admin/categories/AdminCategoryCount";
import AdminCategoryEditButton from "@/app/components/adminDashboard/admin/categories/AdminCategoryEditButton";
import AdminCategoryHiddenBadge from "@/app/components/adminDashboard/admin/categories/AdminCategoryHiddenBadge";
import AdminCategoryName from "@/app/components/adminDashboard/admin/categories/AdminCategoryName";
import AdminCategoryPhoto from "@/app/components/adminDashboard/admin/categories/AdminCategoryPhoto";
import { categoryLanguages } from "@/app/helpers/dashboard/adminCategoryNames";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  One category on one line: its names, its products and "Edit". A main
  category starts with its photo and is a heading; one inside it starts where
  the main name does, so the columns line up over the whole list. On a phone
  the two names stand above each other.
*/
export default function AdminCategoryRow({
  locale,
  category,
  titleId,
  busy,
  onEdit,
}: {
  locale: Locale;
  category: AdminCategory;
  /** The heading's id, for a main category. */
  titleId?: string;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
}) {
  const [own, other] = categoryLanguages(locale);
  const isMain = category.parent_id === null;
  const name = <AdminCategoryName category={category} language={own} />;

  return (
    <div
      className={cn(
        "grid items-center gap-x-3 sm:gap-x-4",
        isMain
          ? "min-h-[60px] grid-cols-[2.5rem_minmax(0,1fr)_auto_2.75rem] py-2 sm:grid-cols-[2.5rem_minmax(0,1fr)_9rem_2.75rem]"
          : "min-h-12 grid-cols-[minmax(0,1fr)_auto_2.75rem] py-1 ps-4 sm:grid-cols-[minmax(0,1fr)_9rem_2.75rem] sm:ps-14",
        category.is_active ? "text-night-ink" : "text-dusk-ink",
      )}
    >
      {isMain && (
        <AdminCategoryPhoto
          slug={category.slug}
          sizes="40px"
          className="size-10 rounded-lg"
          iconClassName="size-6"
        />
      )}
      <div className="grid min-w-0 items-center gap-x-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          {isMain ? (
            <h3 id={titleId} className="min-w-0 text-[1.05rem] leading-snug font-bold">
              {name}
            </h3>
          ) : (
            <p className="min-w-0 text-[0.98rem] leading-snug font-medium">{name}</p>
          )}
          {!category.is_active && <AdminCategoryHiddenBadge />}
        </div>
        <p className="min-w-0 text-[0.95rem] leading-snug text-dusk-ink">
          <AdminCategoryName category={category} language={other} />
        </p>
      </div>
      <AdminCategoryCount locale={locale} category={category} />
      <div className="justify-self-end">
        <AdminCategoryEditButton locale={locale} category={category} busy={busy} onEdit={onEdit} />
      </div>
    </div>
  );
}
