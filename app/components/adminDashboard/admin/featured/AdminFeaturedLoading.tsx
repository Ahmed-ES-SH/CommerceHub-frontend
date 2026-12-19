"use client";

import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title and the shapes of the nominations and the featured products. */
export default function AdminFeaturedLoading() {
  const t = useTranslation("featured");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminFeaturedHeading />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <div className={`${block} h-80`} />
        <div className={`${block} h-80`} />
      </div>
      <div className={`${block} h-[34rem]`} />
    </div>
  );
}
