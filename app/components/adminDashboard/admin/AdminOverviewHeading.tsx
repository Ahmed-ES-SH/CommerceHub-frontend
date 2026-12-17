import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminOverviewHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminOverview");

  return <DashboardPageHeading title={t.title} description={t.subtitle} />;
}
