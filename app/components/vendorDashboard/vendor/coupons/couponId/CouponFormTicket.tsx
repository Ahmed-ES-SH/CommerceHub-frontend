"use client";

import { Banknote, Lock, Percent } from "lucide-react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import { cn } from "@/app/lib/global/utils";

/* The code and the type of a saved coupon, locked for every coupon, used or not (build notes 20). */
export default function CouponFormTicket({ coupon }: { coupon: Coupon }) {
  const t = useTranslation("couponForm.discount");
  const Icon = coupon.type === "percentage" ? Percent : Banknote;
  const notch = "absolute top-1/2 h-7 w-3.5 -translate-y-1/2 bg-canvas-white";

  return (
    <div className="flex flex-col gap-3">
      <p className="sr-only">
        {formatMessage(t.lockedLabel, { code: isolate(coupon.code), type: t[coupon.type] })}
      </p>
      <div
        aria-hidden="true"
        className="relative flex min-h-40 items-center justify-between gap-4 rounded-xl bg-awning-mist px-7 py-5 text-night-ink"
      >
        <span className={cn(notch, "start-0 rounded-e-full")} />
        <span className={cn(notch, "end-0 rounded-s-full")} />
        <div className="flex min-w-0 flex-col gap-2">
          <bdi
            dir="ltr"
            className="font-heading text-[clamp(1.5rem,6vw,2.4rem)] leading-tight font-extrabold break-all"
          >
            {coupon.code}
          </bdi>
          <span className="inline-flex items-center gap-1.5 text-[1rem] font-bold">
            <Icon className="size-[19px] shrink-0" focusable="false" />
            {t[coupon.type]}
          </span>
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-canvas-white">
          <Lock className="size-[22px]" focusable="false" />
        </span>
      </div>
      <p className="text-[0.9rem] text-dusk-ink">{t.locked}</p>
    </div>
  );
}
