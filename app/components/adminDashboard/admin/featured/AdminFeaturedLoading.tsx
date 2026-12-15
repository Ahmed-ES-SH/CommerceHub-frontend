"use client";

import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title and the shapes of the nominations, the featured products and the search. */
export default function AdminFeaturedLoading() {
  const t = useTranslation("featured");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminFeaturedHeading />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className={`${block} h-96`} />
        <div className={`${block} h-96`} />
      </div>
      <div className={`${block} h-[40rem]`} />
      <div className={`${block} h-40`} />
    </div>
  );
}
