import { Suspense } from "react";
import AlertsData from "@/app/components/adminDashboard/admin/alerts/AlertsData";
import AlertsHeading from "@/app/components/adminDashboard/admin/alerts/AlertsHeading";
import AlertsLoading from "@/app/components/adminDashboard/admin/alerts/AlertsLoading";
import { adminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AlertsSearchParams = Promise<AdminAddress>;

/* D7 Alerts (build notes 10). The state, filters and page come from the address. */
export default async function AlertsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AlertsSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = adminAlertsAddress(await searchParams);

  return (
    <>
      <AlertsHeading locale={locale} />
      <Suspense
        key={`${address.state}|${address.type}|${address.store}|${address.page}`}
        fallback={<AlertsLoading locale={locale} part="list" />}
      >
        <AlertsData locale={locale} address={address} />
      </Suspense>
    </>
  );
}
