import AdminAlertTypeCounts from "@/app/components/adminDashboard/shared/AdminAlertTypeCounts";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  locale: Locale;
  openCount: number;
  counts: Record<AdminAlert["type"], number>;
  /** Without a "Most urgent" panel this one fills the row, with its four rows as columns. */
  wide: boolean;
};

/* How many alerts are open, and how many of each kind. */
export default function AlertsOpenPanel({ locale, openCount, counts, wide }: Props) {
  const t = useTranslation("adminFrame.alertsPage");

  return (
    <section
      aria-labelledby="alerts-open-title"
      className={cn(
        "flex flex-col justify-between gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4",
        wide ? "lg:col-span-3" : "lg:col-span-1",
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="alerts-open-title" className="text-headline">{t.openAlerts}</h2>
        <p className="tnum font-heading text-[3rem] leading-none font-extrabold">{formatNumber(openCount, locale)}</p>
      </div>
      <AdminAlertTypeCounts locale={locale} titles={t.titles} counts={counts} wide={wide} />
    </section>
  );
}
