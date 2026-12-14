import AlertCard from "@/app/components/adminDashboard/admin/alerts/AlertCard";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { locale: Locale; state: "open" | "resolved"; alerts: AdminAlert[]; onResolve: (alert: AdminAlert) => void };

export default function AlertRows({ locale, state, alerts, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <section className="mt-8">
      <h2 className="text-headline">{state === "open" ? t.openAlerts : t.resolved}</h2>
      {alerts.length === 0 && state === "resolved"
        ? <p className="mt-5">{t.noResolved}</p>
        : <ul className="mt-4 space-y-3">{alerts.map((alert) => <AlertCard key={alert.id} alert={alert} locale={locale} state={state} onResolve={onResolve}/>)}</ul>}
    </section>
  );
}
