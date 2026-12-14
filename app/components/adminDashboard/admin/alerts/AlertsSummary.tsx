import { CircleCheck } from "lucide-react";
import AlertsOpenPanel from "@/app/components/adminDashboard/admin/alerts/AlertsOpenPanel";
import AlertsUrgentPanel from "@/app/components/adminDashboard/admin/alerts/AlertsUrgentPanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  openCount: number;
  counts: Record<AdminAlert["type"], number>;
  mostUrgent: AdminAlert | null;
  onResolve: (alert: AdminAlert) => void;
};

/* Above the list: "Most urgent" beside the open counts, or one calm panel when nothing is open. */
export default function AlertsSummary({ locale, scenario, openCount, counts, mostUrgent, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (openCount === 0) {
    return (
      <section
        aria-labelledby="alerts-none-title"
        className="flex items-center gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:flex-col max-sm:items-start max-sm:p-5"
      >
        <CircleCheck className="size-14 flex-none text-marigold" aria-hidden="true" focusable="false" />
        <div className="flex flex-col gap-1.5">
          <h2 id="alerts-none-title" className="text-headline">{t.noOpenTitle}</h2>
          <p className="text-ink-haze">{t.noOpenText}</p>
        </div>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
      {mostUrgent && <AlertsUrgentPanel alert={mostUrgent} locale={locale} scenario={scenario} onResolve={onResolve} />}
      <AlertsOpenPanel locale={locale} openCount={openCount} counts={counts} wide={!mostUrgent} />
    </div>
  );
}
