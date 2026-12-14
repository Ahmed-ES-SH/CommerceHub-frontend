import Image from "next/image";
import AdminCategoryPreviewNames from "@/app/components/adminDashboard/admin/categories/AdminCategoryPreviewNames";
import { categoryLanguages } from "@/app/helpers/dashboard/adminCategoryNames";
import { categoryPreview } from "@/app/helpers/dashboard/adminCategoryPreview";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* How the names in the form will stand beside the others of their place, in both languages. */
export default function AdminCategoryPreview({ locale, panel }: { locale: Locale; panel: AdminCategoryFormState }) {
  const t = useTranslation("categories.preview");
  const { beside, photo } = categoryPreview(panel.tree, panel.edited, panel.values.parent_id || null);

  return (
    <section
      aria-labelledby="category-preview-title"
      className="flex min-w-0 flex-col gap-4 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <h2
        id="category-preview-title"
        className="font-heading text-[1.25rem] leading-tight font-extrabold [font-stretch:120%]"
      >
        {t.title}
      </h2>
      {photo && (
        <Image
          src={photo}
          alt=""
          width={1200}
          height={600}
          sizes="(min-width: 1280px) 30vw, 100vw"
          className="h-44 w-full rounded-xl object-cover"
        />
      )}
      {categoryLanguages(locale).map((language) => (
        <AdminCategoryPreviewNames
          key={language}
          language={language}
          title={t.in[language]}
          emptyText={t.empty}
          beside={beside}
          typed={panel.values}
        />
      ))}
    </section>
  );
}
