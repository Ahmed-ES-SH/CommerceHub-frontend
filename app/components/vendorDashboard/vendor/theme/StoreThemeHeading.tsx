import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The title of Store theme and the way back to the landing page builder (build notes 19). */
export default function StoreThemeHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storeTheme").heading;

  return (
    <DashboardPageHeading
      title={t.title}
      description={t.subtitle}
      back={{ href: routes.vendor.landingPage(locale), label: t.back }}
    />
  );
}
