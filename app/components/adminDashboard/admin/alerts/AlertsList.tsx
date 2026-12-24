"use client";

import { useEffect, useRef, useState } from "react";
import AlertRows from "@/app/components/adminDashboard/admin/alerts/AlertRows";
import AlertsPager from "@/app/components/adminDashboard/admin/alerts/AlertsPager";
import AlertsSummary from "@/app/components/adminDashboard/admin/alerts/AlertsSummary";
import AlertsToolbar from "@/app/components/adminDashboard/admin/alerts/AlertsToolbar";
import ResolvedAlertsPreview from "@/app/components/adminDashboard/admin/alerts/ResolvedAlertsPreview";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import AdminRefundCaution from "@/app/components/adminDashboard/shared/AdminRefundCaution";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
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
  const filtered = Boolean(data.filters.type || data.filters.store);
  const emptyMessage =
    view.alerts.length > 0
      ? null
      : data.state === "resolved"
        ? t.noResolved
        : filtered
          ? t.noMatch
          : view.mostUrgent
            ? t.noOtherOpen
            : null;

  useEffect(() => {
    if (resolvedHere.length > 0) listRef.current?.focus();
  }, [resolvedHere]);

  return (
    <>
      {data.state === "open" && (
        <AlertsSummary
          locale={locale}
          openCount={view.openCount}
          mostUrgent={filtered ? null : view.mostUrgent}
          onResolve={resolve.open}
        />
      )}
      <DashboardListFrame
        toolbar={
          <AlertsToolbar
            locale={locale}
            scenario={scenario}
            openCount={view.openCount}
            resolvedCount={view.resolvedCount}
            filters={data.filters}
            typeCounts={view.typeCounts}
            storeOptions={data.storeOptions}
          />
        }
        pagination={
          view.alerts.length > 0 ? (
            <AlertsPager
              locale={locale}
              scenario={scenario}
              state={data.state}
              type={data.filters.type}
              store={data.filters.store}
              currentPage={currentPage}
              lastPage={lastPage}
            />
          ) : undefined
        }
      >
        <div ref={listRef} tabIndex={-1} className="outline-none">
          <AlertRows
            locale={locale}
            scenario={scenario}
            state={data.state}
            alerts={view.alerts}
            emptyMessage={emptyMessage}
            onResolve={resolve.open}
          />
        </div>
      </DashboardListFrame>
      {data.state === "open" && (
        <ResolvedAlertsPreview
          alerts={view.resolvedLately}
          locale={locale}
          scenario={scenario}
          resolvedHereIds={view.resolvedHereIds}
        />
      )}
      {resolve.alert && (
        <AdminAlertResolveDialog
          typeTitle={t.titles[resolve.alert.type]}
          orderNumber={resolve.alert.order_number}
          storeName={resolve.alert.store.name}
          busy={resolve.busy}
          noteTooLong={resolve.error === "NOTE_TOO_LONG"}
          error={resolve.error === "FAILED" ? t.resolveFailed : null}
          onCancel={resolve.close}
          onConfirm={resolve.confirm}
        >
          {resolve.alert.type === "refund_failed" && resolve.alert.amount_cents !== null && (
            <p className="text-dusk-ink">
              <AdminRefundCaution
                locale={locale}
                customerName={resolve.alert.customer.name}
                cents={resolve.alert.amount_cents}
              />
            </p>
          )}
        </AdminAlertResolveDialog>
      )}
    </>
  );
}
