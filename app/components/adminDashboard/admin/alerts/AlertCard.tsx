import Link from "next/link";
import { AlertCircle, CreditCard, ExternalLink, RotateCcw, Webhook, type LucideIcon } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { routes } from "@/app/lib/global/routes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { alert: AdminAlert; locale: Locale; state: "open" | "resolved"; onResolve: (alert: AdminAlert) => void };
export type AlertLabels = {
  refundFailed: string; lateRefund: string; mismatchRefund: string; webhookFailed: string;
  stillOwed: string; latePayment: string; minutes: string; beingSentBack: string; sentBack: string;
  amountMismatch: string; webhookText: string; noNote: string; resolvedBy: string; formerAdmin: string;
};

export function getAlertTitle(alert: AdminAlert, labels: Pick<AlertLabels, "refundFailed" | "lateRefund" | "mismatchRefund" | "webhookFailed">) {
  switch (alert.type) {
    case "refund_failed": return labels.refundFailed;
    case "auto_refund_order_not_payable": return labels.lateRefund;
    case "auto_refund_amount_mismatch": return labels.mismatchRefund;
    case "webhook_processing_failed": return labels.webhookFailed;
  }
}

function description(alert: AdminAlert, t: AlertLabels, locale: Locale) {
  if (alert.type === "refund_failed" && alert.amount_cents !== null) {
    return formatMessage(t.stillOwed, { customer: alert.customer.name, amount: formatMoney(alert.amount_cents, locale) });
  }
  if (alert.type === "auto_refund_order_not_payable" && alert.amount_cents !== null && alert.late_by_minutes !== null) {
    return formatMessage(t.latePayment, {
      amount: formatMoney(alert.amount_cents, locale),
      time: `${alert.late_by_minutes} ${t.minutes}`,
      refund: alert.refund_pending ? t.beingSentBack : t.sentBack,
    });
  }
  if (alert.type === "auto_refund_amount_mismatch" && alert.amount_cents !== null && alert.order_total_cents !== null) {
    return formatMessage(t.amountMismatch, {
      paid: formatMoney(alert.amount_cents, locale),
      total: formatMoney(alert.order_total_cents, locale),
    });
  }
  return alert.type === "webhook_processing_failed" ? t.webhookText : null;
}

const alertIcons: Record<AdminAlert["type"], LucideIcon> = {
  refund_failed: CreditCard,
  auto_refund_order_not_payable: RotateCcw,
  auto_refund_amount_mismatch: AlertCircle,
  webhook_processing_failed: Webhook,
};

function resolutionDetails(alert: AdminAlert, locale: Locale, labels: AlertLabels) {
  return (
    <p className="mt-2 text-sm" dir="auto">
      {alert.resolution_note || labels.noNote} · {labels.resolvedBy.replace("{name}", alert.resolved_by || labels.formerAdmin).replace(" · {date}", "")} ·
      <LocalTime iso={alert.resolved_at ?? alert.created_at} locale={locale} kind="dateTime"/>
    </p>
  );
}

export default function AlertCard({ alert, locale, state, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const Icon = alertIcons[alert.type];
  const copy = description(alert, t, locale);
  return (
    <li className="rounded-xl border border-ink-mist bg-canvas-white p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <Icon className="mt-1 size-5 flex-none" aria-hidden="true"/>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold">{getAlertTitle(alert, t)}</h3>
          {copy && <p dir="auto" className="mt-1">{copy}</p>}
          <p className="mt-2 text-sm"><bdi>{alert.store.name}</bdi>{alert.order_number ? <> · <bdi dir="ltr">{alert.order_number}</bdi></> : ` · ${t.noOrder}`} · <LocalTime iso={alert.created_at} locale={locale} kind="dateTime"/></p>
          {state === "resolved" && resolutionDetails(alert, locale, t)}
          <div className="mt-3 flex flex-wrap gap-2">
            {alert.order_number && <Link className="inline-flex min-h-11 items-center gap-2 underline" href={routes.admin.order(locale, alert.order_number)}>{t.openOrder}<ExternalLink className="size-4" aria-hidden="true"/></Link>}
            {state === "open" && <button className="min-h-11 rounded-lg bg-marigold px-4 font-semibold" onClick={() => onResolve(alert)}>{t.resolve}</button>}
          </div>
        </div>
      </div>
    </li>
  );
}
