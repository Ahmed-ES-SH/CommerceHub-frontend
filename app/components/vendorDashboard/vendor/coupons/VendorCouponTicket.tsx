import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import { isLongCouponCode } from "@/app/helpers/dashboard/couponText";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* The coupon as a paper ticket: the notches take the white panel's color. */
export default function VendorCouponTicket({
  locale,
  coupon,
  compact = false,
}: {
  locale: Locale;
  coupon: Coupon;
  compact?: boolean;
}) {
  const notch = cn(
    "absolute top-1/2 -translate-y-1/2 border-2 border-night-ink bg-canvas-white",
    compact ? "h-5 w-2.5" : "h-7 w-3.5",
  );

  return (
    <div
      className={cn(
        "relative flex min-w-0 flex-col items-center justify-center rounded-xl border-2 border-night-ink bg-canvas-white text-center",
        // The compact ticket keeps its size for a short code and grows for a longer one.
        compact ? "min-h-20 w-fit max-w-64 min-w-40 gap-1 px-5 py-2" : "gap-2 px-7 py-7",
      )}
    >
      <span aria-hidden="true" className={cn(notch, "-start-0.5 rounded-e-full border-s-0")} />
      <span aria-hidden="true" className={cn(notch, "-end-0.5 rounded-s-full border-e-0")} />
      <bdi
        dir="ltr"
        className={cn(
          "max-w-full font-heading leading-tight font-extrabold wrap-anywhere text-night-ink",
          compact ? "text-[1.25rem]" : "text-[clamp(1.4rem,2.4vw,2.1rem)]",
          compact && isLongCouponCode(coupon.code) && "text-[0.95rem]",
        )}
      >
        {coupon.code}
      </bdi>
      <span className={cn("font-bold text-dusk-ink", compact ? "text-[0.85rem]" : "text-[1.05rem]")}>
        <VendorCouponDiscount locale={locale} coupon={coupon} />
      </span>
    </div>
  );
}
