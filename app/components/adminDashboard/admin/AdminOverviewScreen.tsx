import { Suspense, type ReactNode } from "react";
import AdminOverviewAlerts from "@/app/components/adminDashboard/admin/AdminOverviewAlerts";
import AdminOverviewLayout from "@/app/components/adminDashboard/admin/AdminOverviewLayout";
import AdminOverviewPartLoading from "@/app/components/adminDashboard/admin/AdminOverviewPartLoading";
import AdminOverviewSales from "@/app/components/adminDashboard/admin/AdminOverviewSales";
import AdminOverviewTopStores from "@/app/components/adminDashboard/admin/AdminOverviewTopStores";
import AdminOverviewWaiting from "@/app/components/adminDashboard/admin/AdminOverviewWaiting";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Each part loads apart, so one that fails or is slow never hides the others (build notes 22). */
export default async function AdminOverviewScreen({ locale }: { locale: Locale }) {
  await requirePlatformAdmin(locale);

  function loaded(part: AdminOverviewPart, panel: ReactNode) {
    return <Suspense fallback={<AdminOverviewPartLoading locale={locale} part={part} />}>{panel}</Suspense>;
  }

  return (
    <AdminOverviewLayout
      locale={locale}
      parts={{
        waiting: loaded("waiting", <AdminOverviewWaiting locale={locale} />),
        alerts: loaded("alerts", <AdminOverviewAlerts locale={locale} />),
        sales: loaded("sales", <AdminOverviewSales locale={locale} />),
        topStores: loaded("topStores", <AdminOverviewTopStores locale={locale} />),
      }}
    />
  );
}
