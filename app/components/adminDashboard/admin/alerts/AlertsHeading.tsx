import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AlertsHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminFrame").alertsPage;

  return <DashboardPageHeading title={t.title} description={t.subtitle} />;
}
