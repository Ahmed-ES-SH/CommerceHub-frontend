"use client";

import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { couponStatusIcons } from "@/app/lib/dashboard/couponStatusIcons";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";

/* Where the coupon stands, as a white pill with an icon and a word, like the badges of an order. */
export default function VendorCouponStatus({ coupon, now }: { coupon: Coupon; now: string }) {
  const t = useTranslation("coupons.status");
  const status = couponStatus(coupon, now);
  const Icon = couponStatusIcons[status];

  return (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] border-night-ink bg-canvas-white px-2.5 text-[0.85rem] font-semibold whitespace-nowrap text-night-ink">
      <Icon className="size-3.5 shrink-0" aria-hidden="true" focusable="false" />
      {t[status]}
    </span>
  );
}
