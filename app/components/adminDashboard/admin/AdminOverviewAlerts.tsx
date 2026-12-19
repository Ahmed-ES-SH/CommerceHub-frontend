import { CircleCheck } from "lucide-react";
import AdminOverviewAlertRow from "@/app/components/adminDashboard/admin/AdminOverviewAlertRow";
import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import PillLink from "@/app/components/global/PillLink";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { getAdminOverviewAlerts } from "@/app/helpers/dashboard/getAdminOverview";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOverviewAlerts as AlertsAnswer } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Open alerts: the three most important rows, or a quiet note when nothing is open. */
export default async function AdminOverviewAlerts({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").alerts;
  let alerts: AlertsAnswer;
  try {
    alerts = await getAdminOverviewAlerts(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="alerts" />;
  }
  const noneOpen = alerts.open_count === 0;

  return (
    <section
      aria-labelledby="overview-alerts-title"
      className="flex min-w-0 flex-col gap-4 border-t-2 border-night-ink pt-4 text-night-ink"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="overview-alerts-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
          {t.title}
        </h2>
        <span className="tnum inline-flex min-h-6 items-center rounded-full bg-night-ink px-2.5 text-sm font-bold text-canvas-white">
          {formatNumber(alerts.open_count, locale)}
        </span>
      </div>
      {noneOpen ? (
        <div className="flex items-start gap-2 text-[0.92rem] text-dusk-ink">
          <CircleCheck className="mt-0.5 size-5 flex-none text-night-ink" aria-hidden="true" focusable="false" />
          <p>{t.none}</p>
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-kerb-line">
          {alerts.alerts.map((alert) => (
            <AdminOverviewAlertRow key={alert.id} locale={locale} alert={alert} />
          ))}
        </ul>
      )}
      <PillLink
        href={alertsHref(locale, { state: noneOpen ? "resolved" : "open" }, scenario)}
        variant="line"
        className="min-h-11 self-start"
      >
        {noneOpen ? t.seeResolved : t.open}
      </PillLink>
    </section>
  );
}
