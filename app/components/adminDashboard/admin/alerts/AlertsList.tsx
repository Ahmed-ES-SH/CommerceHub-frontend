"use client";

import { useEffect, useRef, useState } from "react";
import AlertRows from "@/app/components/adminDashboard/admin/alerts/AlertRows";
import AlertsPager from "@/app/components/adminDashboard/admin/alerts/AlertsPager";
import AlertsStatusFilters from "@/app/components/adminDashboard/admin/alerts/AlertsStatusFilters";
import AlertsSummary from "@/app/components/adminDashboard/admin/alerts/AlertsSummary";
import ResolvedAlertsPreview from "@/app/components/adminDashboard/admin/alerts/ResolvedAlertsPreview";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import { adminAlertsView, type AdminAlertsData } from "@/app/helpers/dashboard/adminAlertsView";
import { useResolveAdminAlert } from "@/app/hooks/dashboard/useResolveAdminAlert";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = AdminAlertsData & {
  locale: Locale;
  scenario: string;
  currentPage: number;
  lastPage: number;
};

/*
  The alerts of one page (build notes 10). An alert resolved here moves out
  of the open list at once and the numbers follow; the focus goes to the list
  because the button that was pressed is gone.
*/
export default function AlertsList({ locale, scenario, currentPage, lastPage, ...data }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const { showToast } = useToast();
  const [resolvedHere, setResolvedHere] = useState<AdminAlert[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const resolve = useResolveAdminAlert((updated) => {
    setResolvedHere((earlier) => [updated, ...earlier.filter((alert) => alert.id !== updated.id)]);
    showToast(t.resolvedToast, null);
  });
  const view = adminAlertsView(data, resolvedHere);

  useEffect(() => {
    if (resolvedHere.length > 0) listRef.current?.focus();
  }, [resolvedHere]);

  return (
    <>
      {data.state === "open" && (
        <AlertsSummary
          locale={locale}
          scenario={scenario}
          openCount={view.openCount}
          counts={view.typeCounts}
          mostUrgent={view.mostUrgent}
          onResolve={resolve.open}
        />
      )}
      <div
        ref={listRef}
        tabIndex={-1}
        className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 outline-none max-sm:p-4"
      >
        <AlertsStatusFilters
          locale={locale}
          scenario={scenario}
          state={data.state}
          openCount={view.openCount}
          resolvedCount={view.resolvedCount}
        />
        <AlertRows locale={locale} scenario={scenario} state={data.state} alerts={view.alerts} onResolve={resolve.open} />
        <AlertsPager locale={locale} scenario={scenario} state={data.state} currentPage={currentPage} lastPage={lastPage} />
      </div>
      {data.state === "open" && (
        <ResolvedAlertsPreview alerts={view.resolvedLately} locale={locale} resolvedHereIds={view.resolvedHereIds} />
      )}
      {resolve.alert && (
        <AdminAlertResolveDialog
          alert={resolve.alert}
          locale={locale}
          busy={resolve.busy}
          error={resolve.error}
          onCancel={resolve.close}
          onConfirm={resolve.confirm}
        />
      )}
    </>
  );
}
