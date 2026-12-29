import { TriangleAlert } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { adminAlertText, alertOwedCents } from "@/app/helpers/dashboard/adminAlertText";
import { refundCase } from "@/app/helpers/dashboard/refundCase";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  alert: AdminAlertRow;
  locale: Locale;
  onResolve: (alert: AdminAlertRow) => void;
};

/* The oldest open refund that failed: who is owed what, and the two things to do about it. */
export default function AlertsUrgentPanel({ alert, locale, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const since = <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />;
  const order = alert.order_number;
  const sentence = adminAlertText(alert, t, locale);
  // No large amount without a sentence that says what it is.
  const cents = sentence === null ? null : alertOwedCents(alert);
  // Only then is it certain that the refund didn't go through.
  const failed = refundCase(alert.payment_status, alert.is_refund_stopped) === "failed";
  const resolveLabel = formatMessage(order ? t.resolveNamed : t.resolveNamedNoOrder, {
    type: t.titles[alert.type],
    order: order ?? "",
  });

  return (
    <section
      aria-labelledby="alerts-urgent-title"
      className="grid gap-4 rounded-2xl bg-night-ink px-5 py-4 text-canvas-white focus-on-dark max-sm:px-4 sm:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-6"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-error-brick">
          <TriangleAlert className="size-5" aria-hidden="true" focusable="false" />
        </span>
        {cents !== null && (
          <p className="tnum font-heading text-[1.8rem] leading-none font-extrabold [font-stretch:118%]">
            <Money cents={cents} locale={locale} />
          </p>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2
            id="alerts-urgent-title"
            className="font-heading text-[1.25rem] leading-tight font-extrabold [font-stretch:118%]"
          >
            {t.mostUrgent}
          </h2>
          <p className="text-[0.85rem] text-ink-haze">{richMessage(t.since, { date: since })}</p>
          {alert.store && <p className="text-[0.85rem] font-semibold"><bdi>{alert.store.name}</bdi></p>}
        </div>
        <p className="text-[1rem] leading-snug font-semibold">{sentence ?? t.titles[alert.type]}</p>
        <p className="text-[0.9rem] text-ink-haze">
          {order
            ? richMessage(failed ? t.refundNotDone : t.orderLine, { order: <bdi dir="ltr">{order}</bdi> })
            : t.noOrder}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-1 lg:justify-end">
        {order && (
          <PillLink variant="accent" className="focus-on-dark min-h-11" href={routes.admin.order(locale, order)}>
            {t.openOrder}
            <span className="sr-only"> {order}</span>
          </PillLink>
        )}
        <PillButton
          variant="line"
          className="focus-on-dark min-h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
          aria-label={resolveLabel}
          onClick={() => onResolve(alert)}
        >
          {t.confirmResolve}
        </PillButton>
      </div>
    </section>
  );
}
