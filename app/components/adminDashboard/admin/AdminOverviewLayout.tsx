import type { ReactNode } from "react";
import AdminOverviewHeading from "@/app/components/adminDashboard/admin/AdminOverviewHeading";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Where the title and the four parts stand. The loading page and the loaded one share it. */
export default function AdminOverviewLayout({
  locale,
  parts,
}: {
  locale: Locale;
  parts: Record<AdminOverviewPart, ReactNode>;
}) {
  return (
    <>
      <AdminOverviewHeading locale={locale} />
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-3">
        <div className="grid min-w-0 grid-cols-1 xl:col-span-2">{parts.waiting}</div>
        <div className="grid min-w-0 grid-cols-1">{parts.alerts}</div>
      </div>
      {parts.sales}
      {parts.topStores}
    </>
  );
}
