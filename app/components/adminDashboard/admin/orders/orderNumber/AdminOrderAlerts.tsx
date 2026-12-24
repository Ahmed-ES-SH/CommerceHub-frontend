"use client";

import AdminOrderAlert from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderAlert";
import AdminOrderResolvedAlert from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderResolvedAlert";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import AdminRefundCaution from "@/app/components/adminDashboard/shared/AdminRefundCaution";
import Money from "@/app/components/global/Money";
import { owedCents, type AdminOrderAlertFacts } from "@/app/helpers/dashboard/adminOrderAlertMessage";
import {
  resolveOrderAlert,
  type ResolveClosedText,
  type ResolveProblem,
} from "@/app/helpers/dashboard/resolveOrderAlert";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useAdminOrderQuestion } from "@/app/hooks/dashboard/useAdminOrderQuestion";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderAlert } from "@/app/lib/global/orderTypes";

/** The resolved panel takes the focus, under this id, once its alert is closed. */
const resolvedPanelId = (alertId: string) => `order-alert-${alertId}`;

/* The alerts of the order: a dark panel for each open one, a white one for each that is resolved. */
export default function AdminOrderAlerts({
  locale,
  alerts,
  order,
}: {
  locale: Locale;
  alerts: OrderAlert[];
  order: AdminOrderAlertFacts;
}) {
  const texts = useTranslation("adminFrame.alertsPage");
  const t = useTranslation("adminOrderDetails");
  const { showToast } = useToast();
  const question = useAdminOrderQuestion<string, ResolveClosedText, ResolveProblem>((text, alertId) => {
    showToast(texts[text], null);
    document.getElementById(resolvedPanelId(alertId))?.focus();
  });
  // Here the automatic refund may not have happened, so two titles say less than on the Alerts page.
  const titles = { ...texts.titles, ...t.alert.titles };
  const asked = alerts.find((alert) => alert.id === question.subject);
  const problemTexts = { tooLong: null, failed: texts.resolveFailed, tooMany: t.dialog.tooMany };
  const owed = owedCents(order);

  return (
    <>
      {alerts.map((alert) =>
        alert.state === "open" ? (
          <AdminOrderAlert
            key={alert.id}
            locale={locale}
            order={order}
            alert={alert}
            title={titles[alert.type]}
            onResolve={() => question.ask(alert.id)}
          />
        ) : (
          <AdminOrderResolvedAlert
            key={alert.id}
            id={resolvedPanelId(alert.id)}
            locale={locale}
            alert={alert}
            title={titles[alert.type]}
          >
            {alert.type === "refund_failed" && order.refundStopped && (
              <p className="font-semibold">
                {richMessage(t.alert.refundStopped, {
                  customer: <bdi>{order.customerName}</bdi>,
                  amount: <Money cents={owed} locale={locale} />,
                })}
              </p>
            )}
          </AdminOrderResolvedAlert>
        ),
      )}
      {asked && (
        <AdminAlertResolveDialog
          typeTitle={titles[asked.type]}
          orderNumber={asked.order_number}
          storeName={order.storeName}
          busy={question.busy}
          noteTooLong={question.problem === "tooLong"}
          error={question.problem && problemTexts[question.problem]}
          onCancel={question.close}
          onConfirm={(note) => question.send(() => resolveOrderAlert(asked.id, note, locale))}
        >
          {asked.type === "refund_failed" && (
            <p className="text-dusk-ink">
              {order.paymentStatus === "refund_pending" ? (
                // Here resolving comes before paying, so "make sure they got it first" would be wrong.
                richMessage(t.alert.stopsAutomaticRefund, {
                  customer: <bdi>{order.customerName}</bdi>,
                  amount: <Money cents={owed} locale={locale} />,
                })
              ) : (
                <AdminRefundCaution locale={locale} customerName={order.customerName} cents={owed} />
              )}
            </p>
          )}
        </AdminAlertResolveDialog>
      )}
    </>
  );
}
