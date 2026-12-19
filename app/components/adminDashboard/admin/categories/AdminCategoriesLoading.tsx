"use client";

import AdminCategoriesHeading from "@/app/components/adminDashboard/admin/categories/AdminCategoriesHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const block = "rounded-xl bg-pavement-deep motion-safe:animate-pulse";

/* The title, the search and the shape of the list. */
export default function AdminCategoriesLoading() {
  const t = useTranslation("categories");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminCategoriesHeading />
      <div className="flex flex-col gap-4">
        <div className={`${block} h-11 w-full self-end sm:w-80`} />
        <div className={`${block} h-[40rem]`} />
      </div>
    </div>
  );
}
