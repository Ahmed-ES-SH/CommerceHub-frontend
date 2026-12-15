"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "4 of 50" with a bar that shows the same, or "1, no limit". */
export default function VendorCouponUses({ locale, coupon }: { locale: Locale; coupon: Coupon }) {
  const t = useTranslation("coupons.uses");
  const { used_count: count, usage_limit: limit } = coupon;
  const used = formatNumber(count, locale);
  const text = "tnum text-[0.9rem] font-semibold text-night-ink";

  if (limit === null) return <span className={text}>{formatMessage(t.unlimited, { used })}</span>;

  return (
    <span className="flex w-24 flex-col gap-1.5">
      <span className={text}>{formatMessage(t.limited, { used, limit: formatNumber(limit, locale) })}</span>
      <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-pavement-deep">
        <span
          className="block h-full rounded-full bg-night-ink"
          style={{ inlineSize: `${Math.min(100, (count / limit) * 100)}%` }}
        />
      </span>
    </span>
  );
}
