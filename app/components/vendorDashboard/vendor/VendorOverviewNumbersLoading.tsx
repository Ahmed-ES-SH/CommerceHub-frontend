import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Four plain blocks while the store's numbers load: never a zero that looks like a figure. */
export default function VendorOverviewNumbersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOverview");

  return (
    <div className="grid gap-6 xl:grid-cols-4" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      {[1, 2, 3, 4].map((part) => (
        <div key={part} className="h-44 rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
      ))}
    </div>
  );
}
