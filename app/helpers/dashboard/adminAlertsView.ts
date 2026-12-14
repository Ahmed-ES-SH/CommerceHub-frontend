import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

export type AdminAlertsData = {
  state: "open" | "resolved";
  alerts: AdminAlert[];
  resolvedRecently: AdminAlert[];
  openCount: number;
  resolvedCount: number;
  mostUrgent: AdminAlert | null;
  typeCounts: Record<AdminAlert["type"], number>;
};

/*
  What the page shows once the alerts resolved on it are taken into account:
  they leave the open list, the numbers follow, and they head "Resolved
  lately". The server's list is the truth again after the next reload.
*/
export function adminAlertsView(data: AdminAlertsData, resolvedHere: AdminAlert[]) {
  // The most urgent alert is the oldest one, so it can stand on a later page than this one.
  const serverAlerts = data.mostUrgent ? [...data.alerts, data.mostUrgent] : data.alerts;
  const openIds = new Set(serverAlerts.filter((alert) => alert.state === "open").map((alert) => alert.id));
  const newlyResolved = resolvedHere.filter((alert) => openIds.has(alert.id));
  const goneIds = new Set(newlyResolved.map((alert) => alert.id));

  const alerts = data.state === "open" ? data.alerts.filter((alert) => !goneIds.has(alert.id)) : data.alerts;
  const recentIds = new Set(data.resolvedRecently.map((alert) => alert.id));
  const resolvedLately = [...resolvedHere.filter((alert) => !recentIds.has(alert.id)), ...data.resolvedRecently];

  const typeCounts = { ...data.typeCounts };
  for (const alert of newlyResolved) typeCounts[alert.type] = Math.max(0, typeCounts[alert.type] - 1);

  // The oldest open refund that failed; without the server's choice, the oldest on this page.
  const mostUrgent =
    data.mostUrgent && !goneIds.has(data.mostUrgent.id)
      ? data.mostUrgent
      : (alerts.filter((alert) => alert.type === "refund_failed").at(-1) ?? null);

  return {
    alerts,
    resolvedLately,
    typeCounts,
    mostUrgent,
    openCount: data.openCount - newlyResolved.length,
    resolvedCount: data.resolvedCount + newlyResolved.length,
    resolvedHereIds: new Set(resolvedHere.map((alert) => alert.id)),
  };
}
