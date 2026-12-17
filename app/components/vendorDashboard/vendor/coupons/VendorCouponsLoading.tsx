import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* While the coupons load, the shape of the page is already there, so it does not jump (the same pulse as Orders). */
export default function VendorCouponsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "coupons");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56`} />
      <div className={`${block} h-24`} />
      <div className={`${block} h-96`} />
      <div className="grid gap-6 xl:grid-cols-2">
        <div className={`${block} h-64`} />
        <div className={`${block} h-64`} />
      </div>
    </div>
  );
}
