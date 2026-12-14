"use client";

import AdminCategoriesHeading from "@/app/components/adminDashboard/admin/categories/AdminCategoriesHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title and the shapes of the form, the preview and the six panels. */
export default function AdminCategoriesLoading() {
  const t = useTranslation("categories");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminCategoriesHeading />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className={`${block} h-96 xl:col-span-2`} />
        <div className={`${block} h-80 xl:h-96`} />
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className={`${block} h-72`} />
        ))}
      </div>
    </div>
  );
}
