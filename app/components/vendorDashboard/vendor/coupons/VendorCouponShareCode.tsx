"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import VendorCouponTicket from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponTicket";
import { useCopyCouponCode } from "@/app/hooks/dashboard/useCopyCouponCode";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Stands in for "Last used" until the first order with a coupon (build notes 20): the newest active code, ready to copy. */
export default function VendorCouponShareCode({ locale, coupon }: { locale: Locale; coupon: Coupon }) {
  const t = useTranslation("coupons.share");
  const copy = useCopyCouponCode();

  return (
    <section
      aria-labelledby="coupon-share-code"
      className="flex min-w-0 flex-col gap-4 rounded-[14px] border border-kerb-line bg-canvas-white p-4 sm:flex-row sm:items-center"
    >
      <div className="flex items-center gap-4">
        <h2 id="coupon-share-code" className="sr-only">
          {t.title}
        </h2>
        <VendorCouponTicket locale={locale} coupon={coupon} compact />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.95rem] text-night-ink">{t.text}</p>
        <PillButton variant="lineSmall" className="min-h-11" onClick={() => void copy(coupon.code)}>
          <span className="inline-flex items-center gap-2">
            <Copy className="size-4" aria-hidden="true" focusable="false" />
            {t.copy}
          </span>
        </PillButton>
      </div>
    </section>
  );
}
