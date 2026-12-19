import Link from "next/link";
import AlertResolution from "@/app/components/adminDashboard/admin/alerts/AlertResolution";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { alerts: AdminAlert[]; locale: Locale; scenario: string; resolvedHereIds: Set<string> };

/* The latest resolved alerts, under the open ones, in one plain list. */
export default function ResolvedAlertsPreview({ alerts, locale, scenario, resolvedHereIds }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (alerts.length === 0) return null;
  return (
    <section aria-labelledby="alerts-lately-title" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2
          id="alerts-lately-title"
          className="font-heading text-[1.25rem] leading-tight font-extrabold [font-stretch:118%]"
        >
          {t.resolvedLately}
        </h2>
        <Link
          href={alertsHref(locale, { state: "resolved" }, scenario)}
          scroll={false}
          className="inline-flex min-h-11 items-center text-[0.9rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeAllResolved}
        </Link>
      </div>
      <ul className="flex flex-col divide-y divide-kerb-line">
        {alerts.map((alert) => (
          <li
            key={alert.id}
            className="grid gap-1 py-3 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:items-baseline lg:gap-4"
          >
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              <p className="text-[0.95rem] font-semibold">{t.titles[alert.type]}</p>
              <p className="text-[0.88rem] text-dusk-ink"><bdi>{alert.store.name}</bdi></p>
            </div>
            <AlertResolution alert={alert} locale={locale} byYou={resolvedHereIds.has(alert.id)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
