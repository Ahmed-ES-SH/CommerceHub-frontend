"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* "4 of 50" with a bar that shows the same, or "1 used" beside "No limit". */
export default function VendorCouponUses({
  locale,
  coupon,
  showBar = true,
}: {
  locale: Locale;
  coupon: Coupon;
  showBar?: boolean;
}) {
  const t = useTranslation("coupons.uses");
  const { used_count: count, usage_limit: limit } = coupon;
  const used = formatNumber(count, locale);
  const text = "tnum text-[0.9rem] font-semibold text-night-ink";

  if (limit === null) {
    return (
      <span className={cn(showBar ? "flex flex-col gap-0.5" : "flex flex-wrap items-baseline gap-x-1.5")}>
        <span className={text}>{formatPlural(t.used, count, locale)}</span>
        <span className="text-[0.82rem] text-dusk-ink">{t.noLimit}</span>
      </span>
    );
  }

  return (
    <span className={cn("flex flex-col gap-1.5", showBar && "w-24")}>
      <span className={text}>{formatMessage(t.limited, { used, limit: formatNumber(limit, locale) })}</span>
      {showBar && (
        <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-pavement-deep">
          <span
            className="block h-full rounded-full bg-night-ink"
            style={{ inlineSize: `${Math.min(100, (count / limit) * 100)}%` }}
          />
        </span>
      )}
    </span>
  );
}
