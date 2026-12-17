"use client";

import { TONE_CLASS, type BadgeTone } from "@/app/components/global/StatusBadge";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { couponStatusIcons } from "@/app/lib/dashboard/couponStatusIcons";
import type { Coupon, CouponStatus } from "@/app/lib/dashboard/couponTypes";
import { cn } from "@/app/lib/global/utils";

const STATUS_TONE: Record<CouponStatus, BadgeTone> = {
  active: "ink",
  scheduled: "ink",
  limit_reached: "attention",
  expired: "muted",
  off: "muted",
};

/* Where the coupon stands, in the same badge tones as orders and stores. */
export default function VendorCouponStatus({ coupon, now }: { coupon: Coupon; now: string }) {
  const t = useTranslation("coupons.status");
  const status = couponStatus(coupon, now);
  const Icon = couponStatusIcons[status];

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] px-2.5 text-[0.85rem] font-semibold whitespace-nowrap",
        TONE_CLASS[STATUS_TONE[status]],
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" focusable="false" />
      {t[status]}
    </span>
  );
}
