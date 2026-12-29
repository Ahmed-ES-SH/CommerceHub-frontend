import AlertCard from "@/app/components/adminDashboard/admin/alerts/AlertCard";
import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  /** The id of the list's heading. */
  labelledBy: string;
  alerts: AdminAlertRow[];
  emptyMessage: string;
  onResolve: (alert: AdminAlertRow) => void;
};

/* The list of the chosen state, or the line that says why it has no rows. */
export default function AlertRows({ locale, labelledBy, alerts, emptyMessage, onResolve }: Props) {
  if (alerts.length === 0) return <p className="py-3 text-dusk-ink">{emptyMessage}</p>;
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-col divide-y divide-kerb-line">
      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} locale={locale} onResolve={onResolve} />
      ))}
    </ul>
  );
}
