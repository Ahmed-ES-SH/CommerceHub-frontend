"use client";

import { Banknote, Lock, Percent } from "lucide-react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";

/* The locked code and type of a saved coupon, as one read-only row (build notes 20). */
export default function CouponFormTicket({ coupon }: { coupon: Coupon }) {
  const t = useTranslation("couponForm.discount");
  const Icon = coupon.type === "percentage" ? Percent : Banknote;

  return (
    <>
      <p className="sr-only">
        {formatMessage(t.lockedLabel, { code: isolate(coupon.code), type: t[coupon.type] })} {t.locked}
      </p>
      <div
        aria-hidden="true"
        className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[14px] bg-pavement-deep px-4 py-3 text-night-ink"
      >
        <bdi
          dir="ltr"
          className="min-w-0 font-heading text-[1.35rem] leading-tight font-extrabold break-all"
        >
          {coupon.code}
        </bdi>
        <span className="inline-flex items-center gap-1.5 text-[0.92rem] font-bold">
          <Icon className="size-[18px] shrink-0" focusable="false" />
          {t[coupon.type]}
        </span>
        <span className="ms-auto inline-flex items-center gap-1.5 whitespace-nowrap text-[0.88rem] text-dusk-ink">
          <Lock className="size-4 shrink-0" focusable="false" />
          {t.lockedShort}
        </span>
      </div>
    </>
  );
}
