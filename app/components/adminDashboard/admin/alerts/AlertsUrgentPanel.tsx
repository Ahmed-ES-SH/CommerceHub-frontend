import { TriangleAlert } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { alertOrderHref } from "@/app/helpers/dashboard/adminAlertHref";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  alert: AdminAlert;
  locale: Locale;
  scenario: string;
  onResolve: (alert: AdminAlert) => void;
};

/* The oldest open refund that failed: who is owed what, and the two things to do about it. */
export default function AlertsUrgentPanel({ alert, locale, scenario, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const since = <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />;
  const order = alert.order_number;

  return (
    <section
      aria-labelledby="alerts-urgent-title"
      className="flex flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4 lg:col-span-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="alerts-urgent-title" className="text-headline">{t.mostUrgent}</h2>
        <p className="text-[0.88rem] text-ink-haze">{richMessage(t.since, { date: since })}</p>
      </div>
      <div className="flex items-center gap-3.5">
        <span className="inline-flex size-11 flex-none items-center justify-center rounded-full bg-error-brick">
          <TriangleAlert className="size-6" aria-hidden="true" focusable="false" />
        </span>
        {alert.amount_cents !== null && (
          <p className="tnum font-heading text-[2.8rem] leading-none font-extrabold">
            <Money cents={alert.amount_cents} locale={locale} />
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[1.08rem] font-bold">
          {richMessage(t.stillOwedMoney, { customer: <bdi>{alert.customer.name}</bdi> })}
        </p>
        {order && (
          <p className="text-ink-haze">{richMessage(t.refundNotDone, { order: <bdi dir="ltr">{order}</bdi> })}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-semibold"><bdi>{alert.store.name}</bdi></p>
        <div className="flex flex-wrap items-center gap-3">
          {order && (
            <PillLink variant="accent" className="focus-on-dark" href={alertOrderHref(locale, order, scenario)}>
              {t.openOrder}
            </PillLink>
          )}
          <PillButton
            variant="line"
            className="focus-on-dark min-h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
            onClick={() => onResolve(alert)}
          >
            {t.confirmResolve}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
