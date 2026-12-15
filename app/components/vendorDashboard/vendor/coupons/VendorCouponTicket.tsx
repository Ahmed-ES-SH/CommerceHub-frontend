import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* The coupon as a paper ticket on an Awning Mist panel: the notches take the panel's color. */
export default function VendorCouponTicket({ locale, coupon }: { locale: Locale; coupon: Coupon }) {
  const notch = "absolute top-1/2 h-7 w-3.5 -translate-y-1/2 border-2 border-night-ink bg-awning-mist";

  return (
    <div className="relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border-2 border-night-ink bg-canvas-white px-7 py-7 text-center">
      <span aria-hidden="true" className={cn(notch, "-start-0.5 rounded-e-full border-s-0")} />
      <span aria-hidden="true" className={cn(notch, "-end-0.5 rounded-s-full border-e-0")} />
      <bdi
        dir="ltr"
        className="max-w-full font-heading text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight font-extrabold break-all text-night-ink"
      >
        {coupon.code}
      </bdi>
      <span className="text-[1.05rem] font-bold text-dusk-ink">
        <VendorCouponDiscount locale={locale} coupon={coupon} />
      </span>
    </div>
  );
}
