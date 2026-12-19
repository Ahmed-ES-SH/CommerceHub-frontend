import AlertsHeading from "@/app/components/adminDashboard/admin/alerts/AlertsHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-xl bg-pavement-deep motion-safe:animate-pulse";

/* While the alerts load, their shapes are already there. "all" also stands in for the title. */
export default function AlertsLoading({ locale, part }: { locale: Locale; part: "all" | "list" }) {
  const t = getTranslations(locale, "adminFrame").alertsPage;

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      {part === "all" && <AlertsHeading locale={locale} />}
      <div className={`${block} h-32`} />
      <div className={`${block} h-96`} />
    </div>
  );
}
