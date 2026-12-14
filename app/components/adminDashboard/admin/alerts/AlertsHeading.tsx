import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AlertsHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminFrame").alertsPage;

  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-display text-night-ink">{t.title}</h1>
      <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
    </div>
  );
}
