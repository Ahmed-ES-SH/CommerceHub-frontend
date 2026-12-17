import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Three columns while the store's numbers load: never a zero that looks like a figure. */
export default function VendorOverviewNumbersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOverview");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="grid gap-6 md:grid-cols-3" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className="flex flex-col gap-6">
        <div className={`${block} h-28`} />
        <div className={`${block} h-28`} />
      </div>
      <div className={`${block} h-40`} />
      <div className={`${block} h-40`} />
    </div>
  );
}
