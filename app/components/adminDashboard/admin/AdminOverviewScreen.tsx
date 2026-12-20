import { Suspense, type ReactNode } from "react";
import AdminOverviewAlerts from "@/app/components/adminDashboard/admin/AdminOverviewAlerts";
import AdminOverviewLayout from "@/app/components/adminDashboard/admin/AdminOverviewLayout";
import AdminOverviewPartLoading from "@/app/components/adminDashboard/admin/AdminOverviewPartLoading";
import AdminOverviewSales from "@/app/components/adminDashboard/admin/AdminOverviewSales";
import AdminOverviewTopStores from "@/app/components/adminDashboard/admin/AdminOverviewTopStores";
import AdminOverviewWaiting from "@/app/components/adminDashboard/admin/AdminOverviewWaiting";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminOverviewSearchParams = Promise<AdminAddress>;

/* Each part loads apart, so one that fails or is slow never hides the others (build notes 22). */
export default async function AdminOverviewScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminOverviewSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  const props = { locale, address, scenario: getMockScenario(address) };

  function loaded(part: AdminOverviewPart, panel: ReactNode) {
    return <Suspense fallback={<AdminOverviewPartLoading locale={locale} part={part} />}>{panel}</Suspense>;
  }

  return (
    <AdminOverviewLayout
      locale={locale}
      parts={{
        waiting: loaded("waiting", <AdminOverviewWaiting {...props} />),
        alerts: loaded("alerts", <AdminOverviewAlerts {...props} />),
        sales: loaded("sales", <AdminOverviewSales {...props} />),
        topStores: loaded("topStores", <AdminOverviewTopStores {...props} />),
      }}
    />
  );
}
