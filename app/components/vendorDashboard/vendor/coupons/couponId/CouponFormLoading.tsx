import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* While the coupon loads, the shape of the page is already there, so it does not jump. */
export default function CouponFormLoading({ locale }: { locale?: Locale }) {
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      {locale && <span className="sr-only">{getTranslations(locale, "couponForm").loading}</span>}
      <div className={`${block} h-12 w-56`} />
      <div className={`${block} h-5 w-72 xl:hidden`} />
      <div className="grid items-start gap-6 xl:grid-cols-[460px_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <div className={`${block} h-80`} />
          <div className={`${block} h-96`} />
        </div>
        <div className={`${block} h-96`} />
      </div>
    </div>
  );
}
