import AlertResolution from "@/app/components/adminDashboard/admin/alerts/AlertResolution";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { alerts: AdminAlert[]; locale: Locale; resolvedHereIds: Set<string> };

/* The latest resolved alerts, under the open ones. Hidden until one has been resolved. */
export default function ResolvedAlertsPreview({ alerts, locale, resolvedHereIds }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (alerts.length === 0) return null;
  return (
    <section aria-labelledby="alerts-lately-title" className="flex flex-col gap-4">
      <h2 id="alerts-lately-title" className="text-headline">{t.resolvedLately}</h2>
      <ul className="flex flex-col gap-3">
        {alerts.map((alert) => (
          <li key={alert.id} className="rounded-xl border border-kerb-line bg-canvas-white p-4">
            <p className="font-semibold">
              {t.titles[alert.type]}
              {" · "}
              <bdi>{alert.store.name}</bdi>
            </p>
            <AlertResolution alert={alert} locale={locale} byYou={resolvedHereIds.has(alert.id)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
