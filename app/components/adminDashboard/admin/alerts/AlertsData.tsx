import AlertsFailure from "@/app/components/adminDashboard/admin/alerts/AlertsFailure";
import AlertsList from "@/app/components/adminDashboard/admin/alerts/AlertsList";
import type { AdminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { loadAdminAlerts } from "@/app/helpers/dashboard/loadAdminAlerts";
import type { Locale } from "@/app/lib/global/locales";

/* A failed read shows the error panel, never an empty list. */
export default async function AlertsData({
  locale,
  address,
}: {
  locale: Locale;
  address: AdminAlertsAddress;
}) {
  const load = await loadAdminAlerts(address);
  if (!load.ok) return <AlertsFailure />;

  return (
    <AlertsList locale={locale} address={address} list={load.list} resolvedRecently={load.resolved_recently} />
  );
}
