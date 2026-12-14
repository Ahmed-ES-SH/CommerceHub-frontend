import AlertsList from "@/app/components/adminDashboard/admin/alerts/AlertsList";
import { getAdminAlerts } from "@/app/helpers/dashboard/getAdminAlerts";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The alerts of the chosen state and page. The open view also reads the
  first page of the resolved ones, for "Resolved lately". A failed read
  reaches the error page next to this one, never an empty list.
*/
export default async function AlertsData({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const state = firstValue(address.state) === "resolved" ? "resolved" : "open";
  const [list, resolved] = await Promise.all([
    getAdminAlerts({ ...address, state }),
    state === "open" ? getAdminAlerts({ ...address, state: "resolved", page: "1" }) : null,
  ]);

  return (
    <AlertsList
      locale={locale}
      scenario={scenario}
      state={state}
      alerts={list.data}
      resolvedRecently={resolved?.data ?? []}
      openCount={list.counts.open}
      resolvedCount={list.counts.resolved}
      mostUrgent={list.mostUrgent}
      typeCounts={list.typeCounts}
      currentPage={list.meta.current_page}
      lastPage={list.meta.last_page}
    />
  );
}
