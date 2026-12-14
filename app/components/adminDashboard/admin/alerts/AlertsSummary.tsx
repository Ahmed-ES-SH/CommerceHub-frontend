import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { locale: Locale; openCount: number; counts: Record<AdminAlert["type"], number>; mostUrgent: AdminAlert | null };

function urgentMessage(alert: AdminAlert, t: { stillOwed: string }, locale: Locale) {
  if (alert.amount_cents === null) return null;
  return formatMessage(t.stillOwed, {
    customer: alert.customer.name,
    amount: formatMoney(alert.amount_cents, locale),
  });
}

export default function AlertsSummary({ locale, openCount, counts, mostUrgent }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (openCount === 0) {
    return (
      <section className="mt-7 rounded-xl bg-night-ink p-8 text-canvas-white">
        <CheckCircle2 className="size-9" aria-hidden="true"/>
        <h2 className="mt-3 text-headline">{t.noOpenTitle}</h2>
        <p className="mt-2">{t.noOpenText}</p>
      </section>
    );
  }

  const metrics = [
    ["refund_failed", t.refundsFailedCount],
    ["auto_refund_order_not_payable", t.lateRefundsCount],
    ["auto_refund_amount_mismatch", t.mismatchesCount],
    ["webhook_processing_failed", t.webhooksFailedCount],
  ] as const;
  const message = mostUrgent ? urgentMessage(mostUrgent, t, locale) : null;
  return (
    <section aria-label={t.openAlerts} className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {mostUrgent && <div className="col-span-2 rounded-xl bg-night-ink p-5 text-canvas-white">
        <h2 className="text-xl font-bold">{t.mostUrgent}</h2>
        <p className="mt-2 font-semibold">{t.refundFailed}</p>
        {message && <p dir="auto" className="mt-1">{message}</p>}
      </div>}
      {metrics.map(([type, label]) => <div key={type} className="rounded-xl border border-ink-mist bg-pavement p-4">
        <p className="text-sm">{label}</p><p className="mt-2 text-headline tnum">{counts[type]}</p>
      </div>)}
    </section>
  );
}
