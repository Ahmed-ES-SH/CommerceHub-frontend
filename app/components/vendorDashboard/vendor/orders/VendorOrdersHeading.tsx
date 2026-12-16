import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The title of the orders page (build notes 7). The seller has no action here: orders come from shoppers. */
export default function VendorOrdersHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOrders").heading;

  return <DashboardPageHeading title={t.title} description={t.subtitle} />;
}
