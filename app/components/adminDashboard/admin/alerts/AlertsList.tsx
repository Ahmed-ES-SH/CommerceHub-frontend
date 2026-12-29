"use client";

import { useRef } from "react";
import AlertRows from "@/app/components/adminDashboard/admin/alerts/AlertRows";
import AlertsPager from "@/app/components/adminDashboard/admin/alerts/AlertsPager";
import AlertsSummary from "@/app/components/adminDashboard/admin/alerts/AlertsSummary";
import AlertsToolbar from "@/app/components/adminDashboard/admin/alerts/AlertsToolbar";
import ResolvedAlertsPreview from "@/app/components/adminDashboard/admin/alerts/ResolvedAlertsPreview";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import AdminRefundCaution from "@/app/components/adminDashboard/shared/AdminRefundCaution";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import type { AdminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { alertOwedCents } from "@/app/helpers/dashboard/adminAlertText";
import { refundCase } from "@/app/helpers/dashboard/refundCase";
import {
  resolveOrderAlert,
  type ResolveClosedText,
  type ResolveProblem,
} from "@/app/helpers/dashboard/resolveOrderAlert";
import { useAdminOrderQuestion } from "@/app/hooks/dashboard/useAdminOrderQuestion";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlertRow, AdminAlertsList } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  address: AdminAlertsAddress;
  list: AdminAlertsList;
  resolvedRecently: AdminAlertRow[] | null;
};

const LIST_HEADING_ID = "alerts-list-title";

/*
  The alerts of one page (build notes 10). The list and every number are the
  server's. After an alert is resolved they are read again, and the focus goes
  to the list's heading, because the button that was pressed may be gone.
*/
export default function AlertsList({ locale, address, list, resolvedRecently }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const { showToast } = useToast();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = useAdminOrderQuestion<string, ResolveClosedText, ResolveProblem>((text) => {
    showToast(t[text], null);
    headingRef.current?.focus();
  });

  const { data: alerts, meta, counts } = list;
  const { state } = address;
  const filtered = Boolean(address.type || address.store);
  // The API leaves the most urgent one out of the open list only without filters.
  const mostUrgent = state === "open" && !filtered ? list.most_urgent : null;
  const asked = (mostUrgent ? [mostUrgent, ...alerts] : alerts).find((alert) => alert.id === question.subject);

  function emptyMessage(): string {
    if (filtered) return t.noMatch;
    if (state === "resolved") return t.noResolved;
    return mostUrgent ? t.noOtherOpen : t.noOpen;
  }

  return (
    <>
      {state === "open" && (
        <AlertsSummary
          locale={locale}
          openCount={counts.open}
          mostUrgent={mostUrgent}
          onResolve={(alert) => question.ask(alert.id)}
        />
      )}
      <div className="flex min-w-0 flex-col gap-3">
        <h2
          ref={headingRef}
          id={LIST_HEADING_ID}
          tabIndex={-1}
          className="self-start font-heading text-[1.25rem] leading-tight font-extrabold [font-stretch:118%]"
        >
          {state === "open" ? t.openAlerts : t.resolvedAlerts}
        </h2>
        <DashboardListFrame
          toolbar={
            <AlertsToolbar
              locale={locale}
              address={address}
              counts={counts}
              typeCounts={list.type_counts}
              stores={list.filter_stores}
            />
          }
          pagination={
            alerts.length > 0 ? (
              <AlertsPager
                locale={locale}
                address={address}
                currentPage={meta.current_page}
                lastPage={meta.last_page}
              />
            ) : undefined
          }
        >
          <AlertRows
            locale={locale}
            labelledBy={LIST_HEADING_ID}
            alerts={alerts}
            emptyMessage={emptyMessage()}
            onResolve={(alert) => question.ask(alert.id)}
          />
        </DashboardListFrame>
      </div>
      {state === "open" && resolvedRecently && (
        <ResolvedAlertsPreview alerts={resolvedRecently} locale={locale} />
      )}
      {asked && (
        <AdminAlertResolveDialog
          typeTitle={t.titles[asked.type]}
          orderNumber={asked.order_number}
          storeName={asked.store?.name ?? null}
          busy={question.busy}
          problem={question.problem}
          onCancel={question.close}
          onConfirm={(note) => question.send(() => resolveOrderAlert(asked.id, note, locale))}
        >
          {asked.type === "refund_failed" && (
            <AdminRefundCaution
              locale={locale}
              refund={refundCase(asked.payment_status, asked.is_refund_stopped)}
              customerName={asked.customer_name}
              cents={alertOwedCents(asked)}
            />
          )}
        </AdminAlertResolveDialog>
      )}
    </>
  );
}
