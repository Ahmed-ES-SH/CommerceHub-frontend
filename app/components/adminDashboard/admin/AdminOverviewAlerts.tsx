import { CircleCheck } from "lucide-react";
import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewUrgent from "@/app/components/adminDashboard/admin/AdminOverviewUrgent";
import AdminAlertTypeCounts from "@/app/components/adminDashboard/shared/AdminAlertTypeCounts";
import PillLink from "@/app/components/global/PillLink";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { getAdminOverviewAlerts } from "@/app/helpers/dashboard/getAdminOverview";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOverviewAlerts as AlertsAnswer } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The open alerts: the most urgent one, or how many of each kind when no refund failed. */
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
      className="flex flex-col justify-between gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex items-center gap-4">
        <span className="tnum font-heading text-[3.5rem] leading-none font-extrabold">
          {formatNumber(alerts.open_count, locale)}
        </span>
        <h2 id="overview-alerts-title" className="font-heading text-[1.45rem] leading-tight font-extrabold">
          {t.title}
        </h2>
      </div>
      {noneOpen && (
        <div className="flex flex-col items-start gap-3">
          <CircleCheck className="size-20" aria-hidden="true" focusable="false" />
          <p className="font-semibold">{t.none}</p>
        </div>
      )}
      {alerts.most_urgent && <AdminOverviewUrgent locale={locale} alert={alerts.most_urgent} scenario={scenario} />}
      {!noneOpen && !alerts.most_urgent && (
        <AdminAlertTypeCounts
          locale={locale}
          titles={getTranslations(locale, "adminFrame").alertsPage.titles}
          counts={alerts.type_counts}
        />
      )}
      <PillLink href={alertsHref(locale, { state: noneOpen ? "resolved" : "open" }, scenario)} className="min-h-11 w-full">
        {noneOpen ? t.seeResolved : t.open}
      </PillLink>
    </section>
  );
}
