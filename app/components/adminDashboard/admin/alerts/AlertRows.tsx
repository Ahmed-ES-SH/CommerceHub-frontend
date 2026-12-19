import AlertCard from "@/app/components/adminDashboard/admin/alerts/AlertCard";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  state: "open" | "resolved";
  alerts: AdminAlert[];
  emptyMessage: string | null;
  onResolve: (alert: AdminAlert) => void;
};

/* The list of the chosen state, or the line that says why it has no rows. */
export default function AlertRows({ locale, scenario, state, alerts, emptyMessage, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (alerts.length === 0) {
    return emptyMessage ? <p className="py-3 text-dusk-ink">{emptyMessage}</p> : null;
  }
  return (
    <ul aria-label={state === "open" ? t.openAlerts : t.resolved} className="flex flex-col divide-y divide-kerb-line">
      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} locale={locale} scenario={scenario} onResolve={onResolve} />
      ))}
    </ul>
  );
}
