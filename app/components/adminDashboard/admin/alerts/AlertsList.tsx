"use client";

import { useState } from "react";
import AlertRows from "@/app/components/adminDashboard/admin/alerts/AlertRows";
import AlertsPagination from "@/app/components/adminDashboard/admin/alerts/AlertsPagination";
import AlertsSummary from "@/app/components/adminDashboard/admin/alerts/AlertsSummary";
import AlertsStatusFilters from "@/app/components/adminDashboard/admin/alerts/AlertsStatusFilters";
import ResolvedAlertsPreview from "@/app/components/adminDashboard/admin/alerts/ResolvedAlertsPreview";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useResolveAdminAlert } from "@/app/hooks/dashboard/useResolveAdminAlert";
import { useToast } from "@/app/hooks/global/useToast";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  state: "open" | "resolved";
  alerts: AdminAlert[];
  resolvedRecently: AdminAlert[];
  openCount: number;
  resolvedCount: number;
  mostUrgent: AdminAlert | null;
  typeCounts: Record<AdminAlert["type"], number>;
  currentPage: number;
  lastPage: number;
};

export default function AlertsList(props: Props) {
  const { locale, state, alerts, resolvedRecently, openCount, resolvedCount, mostUrgent, typeCounts, currentPage, lastPage } = props;
  const t = useTranslation("adminFrame.alertsPage");
  const [resolvedLocally, setResolvedLocally] = useState<AdminAlert[]>([]);
  const { showToast } = useToast();
  const resolve = useResolveAdminAlert((updated) => {
    setResolvedLocally((current) => [updated, ...current.filter((alert) => alert.id !== updated.id)]);
    showToast(t.resolvedToast, null);
  });
  const openIds = new Set(alerts.filter((alert) => alert.state === "open").map((alert) => alert.id));
  const newlyResolved = resolvedLocally.filter((alert) => openIds.has(alert.id));
  const locallyResolvedIds = new Set(newlyResolved.map((alert) => alert.id));
  const visibleAlerts = state === "open" ? alerts.filter((alert) => !locallyResolvedIds.has(alert.id)) : alerts;
  const resolvedPreviews = [
    ...resolvedLocally.filter((alert) => !resolvedRecently.some((recentAlert) => recentAlert.id === alert.id)),
    ...resolvedRecently,
  ];
  const counts = { open: openCount - newlyResolved.length, resolved: resolvedCount + newlyResolved.length };
  const alertCounts = { ...typeCounts };
  for (const alert of newlyResolved) alertCounts[alert.type] = Math.max(0, alertCounts[alert.type] - 1);
  const urgentAlert = mostUrgent && !locallyResolvedIds.has(mostUrgent.id)
    ? mostUrgent
    : visibleAlerts.filter((alert) => alert.type === "refund_failed").at(-1) ?? null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header><h1 className="text-display">{t.title}</h1><p className="mt-2 text-ink-raised">{t.subtitle}</p></header>
      <AlertsStatusFilters locale={locale} state={state} openCount={counts.open} resolvedCount={counts.resolved}/>
      {state === "open" && <AlertsSummary locale={locale} openCount={counts.open} counts={alertCounts} mostUrgent={urgentAlert}/>}
      <AlertRows locale={locale} state={state} alerts={visibleAlerts} onResolve={resolve.open}/>
      <AlertsPagination locale={locale} state={state} currentPage={currentPage} lastPage={lastPage}/>
      {state === "open" && <ResolvedAlertsPreview alerts={resolvedPreviews} locale={locale}/>}
      {resolve.alert && <AdminAlertResolveDialog alert={resolve.alert} locale={locale} busy={resolve.busy} error={resolve.error} onCancel={resolve.close} onConfirm={resolve.confirm}/>}
    </main>
  );
}
