import { Suspense } from "react";
import AlertsData from "@/app/components/adminDashboard/admin/alerts/AlertsData";
import AlertsHeading from "@/app/components/adminDashboard/admin/alerts/AlertsHeading";
import AlertsLoading from "@/app/components/adminDashboard/admin/alerts/AlertsLoading";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type AlertsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/* D7 Alerts (build notes 10). The state, filters and page come from the address. */
export default async function AlertsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AlertsSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  const scenario = getMockScenario(address);

  return (
    <>
      <AlertsHeading locale={locale} />
      <Suspense
        key={`${firstValue(address.state)}|${firstValue(address.type)}|${firstValue(address.store)}|${firstValue(address.page)}|${scenario}`}
        fallback={<AlertsLoading locale={locale} part="list" />}
      >
        <AlertsData locale={locale} address={address} scenario={scenario} />
      </Suspense>
    </>
  );
}
