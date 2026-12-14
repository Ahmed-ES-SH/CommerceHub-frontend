import LocalTime from "@/app/components/global/LocalTime";
import { getAlertTitle } from "@/app/components/adminDashboard/admin/alerts/AlertCard";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { alerts: AdminAlert[]; locale: Locale };

function resolvedBy(alert: AdminAlert, t: { resolvedBy: string; formerAdmin: string }) {
  return t.resolvedBy.replace("{name}", alert.resolved_by || t.formerAdmin).replace(" · {date}", "");
}

export default function ResolvedAlertsPreview({ alerts, locale }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (alerts.length === 0) return null;
  return (
    <section className="mt-8">
      <h2 className="text-headline">{t.resolvedLately}</h2>
      <ul className="mt-3 space-y-2">
        {alerts.map((alert) => <li key={alert.id} dir="auto" className="rounded-xl border border-ink-mist p-4">
          <span className="font-semibold">{getAlertTitle(alert, t)}</span>
          {" · "}<bdi>{alert.store.name}</bdi>{" · "}{alert.resolution_note || t.noNote}{" · "}{resolvedBy(alert, t)}{" · "}
          <LocalTime iso={alert.resolved_at ?? alert.created_at} locale={locale} kind="dateTime"/>
        </li>)}
      </ul>
    </section>
  );
}
