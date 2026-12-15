"use client";

import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { couponStatusIcons } from "@/app/lib/dashboard/couponStatusIcons";
import { couponStatuses, type CouponStatus } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  "Your 6 coupons" (build notes 20): how many coupons each status holds. Lines
  under each other beside the first panel; small boxes that wrap on narrow
  screens, and when the panel has the full width (`wide`).
*/
export default function VendorCouponNumbers({
  locale,
  counts,
  total,
  wide,
}: {
  locale: Locale;
  counts: Record<CouponStatus, number>;
  total: number;
  wide: boolean;
}) {
  const t = useTranslation("coupons");

  return (
    <section
      aria-labelledby="coupon-numbers"
      className={cn(
        "flex min-w-0 flex-col justify-between gap-4 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4",
        !wide && "xl:col-span-2",
      )}
    >
      <h2 id="coupon-numbers" className="font-heading text-[1.4rem] font-extrabold">
        {formatPlural(t.numbers, total, locale)}
      </h2>
      <dl
        className={cn(
          "m-0 flex flex-wrap gap-2",
          !wide && "xl:flex-col xl:flex-nowrap xl:gap-0 xl:divide-y xl:divide-ink-rule",
        )}
      >
        {couponStatuses.map((status) => {
          const Icon = couponStatusIcons[status];
          return (
            <div
              key={status}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl bg-ink-raised px-3 py-2",
                !wide && "xl:rounded-none xl:bg-transparent xl:px-0 xl:py-2.5",
              )}
            >
              <dt className="flex items-center gap-2.5 text-[0.95rem] font-semibold">
                <Icon className="size-5 shrink-0" aria-hidden="true" focusable="false" />
                {t.status[status]}
              </dt>
              <dd className="tnum m-0 font-heading text-[1.5rem] leading-none font-extrabold">
                {formatNumber(counts[status], locale)}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
