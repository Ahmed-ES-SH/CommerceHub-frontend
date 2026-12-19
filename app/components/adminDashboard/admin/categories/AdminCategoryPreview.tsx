import { EyeOff } from "lucide-react";
import AdminCategoryPhoto from "@/app/components/adminDashboard/admin/categories/AdminCategoryPhoto";
import AdminCategoryPreviewNames from "@/app/components/adminDashboard/admin/categories/AdminCategoryPreviewNames";
import { categoryLanguages } from "@/app/helpers/dashboard/adminCategoryNames";
import { categoryPreview } from "@/app/helpers/dashboard/adminCategoryPreview";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* How the names in the form will stand beside the others of their place, in both languages. */
export default function AdminCategoryPreview({ locale, panel }: { locale: Locale; panel: AdminCategoryFormState }) {
  const t = useTranslation("categories.preview");
  const { beside, mainSlug, isUnseen } = categoryPreview(panel.tree, panel.edited, panel.values.parent_id || null);

  return (
    <section aria-labelledby="category-preview-title" className="flex min-w-0 flex-col gap-3.5">
      <h3 id="category-preview-title" className="text-[0.95rem] font-semibold">
        {t.title}
      </h3>
      <AdminCategoryPhoto
        slug={mainSlug}
        sizes="(min-width: 640px) 22rem, 100vw"
        className="h-28 w-full rounded-xl"
        iconClassName="size-14"
      />
      {categoryLanguages(locale).map((language) => (
        <AdminCategoryPreviewNames
          key={language}
          language={language}
          title={t.in[language]}
          emptyText={t.empty}
          beside={beside}
          typed={panel.values}
          isUnseen={isUnseen}
        />
      ))}
      {isUnseen && (
        <p className="flex items-center gap-2 text-sm font-semibold text-dusk-ink">
          <EyeOff className="size-4 flex-none" aria-hidden="true" focusable="false" />
          {t.unseen}
        </p>
      )}
    </section>
  );
}
