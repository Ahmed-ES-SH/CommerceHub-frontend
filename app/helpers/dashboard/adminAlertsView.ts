import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

export type AdminAlertChosenFilters = {
  state: "open" | "resolved";
  type: AdminAlert["type"] | null;
  store: string | null;
};

export type AdminAlertStoreOption = { id: string; name: string };

export type AdminAlertsData = {
  state: "open" | "resolved";
  alerts: AdminAlert[];
  resolvedRecently: AdminAlert[];
  openCount: number;
  resolvedCount: number;
  mostUrgent: AdminAlert | null;
  typeCounts: Record<AdminAlert["type"], number>;
  filters: AdminAlertChosenFilters;
  storeOptions: AdminAlertStoreOption[];
};

/*
  What the page shows once the alerts resolved on it are taken into account:
  they leave the open list, the numbers follow, and they head "Resolved
  lately". The urgent alert is kept out of an unfiltered open list so it is
  not shown twice; a filtered list keeps every matching row.
*/
export function adminAlertsView(data: AdminAlertsData, resolvedHere: AdminAlert[]) {
  const serverOpenAlerts =
    data.state === "open"
      ? [...data.alerts, ...(data.mostUrgent ? [data.mostUrgent] : [])].filter((alert) => alert.state === "open")
      : [];
  const openIds = new Set(serverOpenAlerts.map((alert) => alert.id));
  const newlyResolved = data.state === "open" ? resolvedHere.filter((alert) => openIds.has(alert.id)) : [];
  const goneIds = new Set(newlyResolved.map((alert) => alert.id));

  const alerts = data.state === "open" ? data.alerts.filter((alert) => !goneIds.has(alert.id)) : data.alerts;
  const availableOpen = alerts.filter((alert) => alert.state === "open");
  const serverUrgent = data.mostUrgent && !goneIds.has(data.mostUrgent.id) ? data.mostUrgent : null;
  const oldestRefund =
    [...availableOpen]
      .filter((alert) => alert.type === "refund_failed")
      .sort((first, second) => first.created_at.localeCompare(second.created_at))[0] ?? null;
  const mostUrgent = data.state === "open" ? (serverUrgent ?? oldestRefund) : data.mostUrgent;
  const unfilteredOpen = data.state === "open" && !data.filters.type && !data.filters.store;
  const visibleAlerts = unfilteredOpen && mostUrgent ? alerts.filter((alert) => alert.id !== mostUrgent.id) : alerts;

  const recentIds = new Set(data.resolvedRecently.map((alert) => alert.id));
  const resolvedLately = [
    ...resolvedHere.filter((alert) => !recentIds.has(alert.id)),
    ...data.resolvedRecently,
  ].slice(0, 3);

  const typeCounts = { ...data.typeCounts };
  for (const alert of newlyResolved) typeCounts[alert.type] = Math.max(0, typeCounts[alert.type] - 1);

  return {
    alerts: visibleAlerts,
    resolvedLately,
    typeCounts,
    mostUrgent,
    openCount: data.openCount - newlyResolved.length,
    resolvedCount: data.resolvedCount + newlyResolved.length,
    resolvedHereIds: new Set(resolvedHere.map((alert) => alert.id)),
  };
}
