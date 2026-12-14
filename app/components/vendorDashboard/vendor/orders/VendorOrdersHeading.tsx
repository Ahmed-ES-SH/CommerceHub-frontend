import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The title of the orders page (build notes 7). The seller has no action here: orders come from shoppers. */
export default function VendorOrdersHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOrders").heading;

  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-headline text-night-ink">{t.title}</h1>
      <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
    </div>
  );
}
