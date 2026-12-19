import { CircleCheck } from "lucide-react";
import AlertsUrgentPanel from "@/app/components/adminDashboard/admin/alerts/AlertsUrgentPanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  openCount: number;
  mostUrgent: AdminAlert | null;
  onResolve: (alert: AdminAlert) => void;
};

/* Above the open list: "Most urgent", or one calm panel when nothing is open. */
export default function AlertsSummary({ locale, scenario, openCount, mostUrgent, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (openCount > 0) {
    return mostUrgent ? (
      <AlertsUrgentPanel alert={mostUrgent} locale={locale} scenario={scenario} onResolve={onResolve} />
    ) : null;
  }

  return (
    <section
      aria-labelledby="alerts-none-title"
      className="flex items-center gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:flex-col max-sm:items-start max-sm:p-5"
    >
      <CircleCheck className="size-12 flex-none text-marigold" aria-hidden="true" focusable="false" />
      <div className="flex flex-col gap-1">
        <h2
          id="alerts-none-title"
          className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:118%]"
        >
          {t.noOpenTitle}
        </h2>
        <p className="text-ink-haze">{t.noOpenText}</p>
      </div>
    </section>
  );
}
