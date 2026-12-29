import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The title and three columns while the store's numbers load: never a zero that looks like a figure. */
export default function VendorOverviewNumbersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOverview");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-5" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-7 w-48 rounded-xl`} />
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        <div className="flex flex-col gap-6 sm:row-span-2 md:row-span-1">
          <div className={`${block} h-28`} />
          <div className={`${block} h-28`} />
        </div>
        <div className={`${block} h-40`} />
        <div className={`${block} h-40`} />
      </div>
    </div>
  );
}
