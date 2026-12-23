import type { ReactNode } from "react";
import AdminOverviewHeading from "@/app/components/adminDashboard/admin/AdminOverviewHeading";
import AdminSampleNote from "@/app/components/adminDashboard/shared/AdminSampleNote";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Where the title and the four parts stand. The loading page and the loaded one
  share it. Only the waiting stores are real, so the line stands over the alerts
  and over the money and top stores (plan 06, D3).
*/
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
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">{parts.waiting}</div>
        <div className="flex min-w-0 flex-col gap-3">
          <AdminSampleNote covers="part" />
          {parts.alerts}
        </div>
      </div>
      <AdminSampleNote covers="part" />
      {parts.sales}
      {parts.topStores}
    </>
  );
}
