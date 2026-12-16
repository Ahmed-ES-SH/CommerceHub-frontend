import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the Overview loads, the shape of the page is already there, so it
  does not jump when the numbers arrive. The blocks are a shade darker than
  the page and pulse, so the eye sees that work is going on (as in the
  shopper's order list).
*/
export default function VendorOverviewLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOverview");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className={`${block} h-14`} />
      <div className={`${block} h-36`} />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col gap-6">
          <div className={`${block} h-28`} />
          <div className={`${block} h-28`} />
        </div>
        <div className={`${block} h-40`} />
        <div className={`${block} h-40`} />
      </div>
      <div className={`${block} h-64`} />
    </div>
  );
}
