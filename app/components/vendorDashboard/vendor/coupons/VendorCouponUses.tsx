"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  "4 of 50" with a bar that shows the same, or "1 used" with "No limit". In the
  table the second part hangs under the count without taking height, so the
  count stays on the line of the row's other cells. The count wraps when the
  table has no room for it on one line.
*/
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
  const hanging = showBar && "absolute inset-x-0 top-full";

  return (
    <span
      className={
        showBar ? "relative block w-fit min-w-24" : "flex flex-wrap items-baseline gap-x-1.5"
      }
    >
      <span className="tnum block text-[0.9rem] font-semibold text-night-ink">
        {limit === null
          ? formatPlural(t.used, count, locale)
          : formatMessage(t.limited, { used, limit: formatNumber(limit, locale) })}
      </span>
      {limit === null && (
        <span className={cn("text-[0.82rem] text-dusk-ink", hanging, showBar && "leading-tight")}>
          {t.noLimit}
        </span>
      )}
      {limit !== null && showBar && (
        <span
          aria-hidden="true"
          className={cn("block h-1.5 overflow-hidden rounded-full bg-pavement-deep", hanging)}
        >
          <span
            className="block h-full rounded-full bg-night-ink"
            style={{ inlineSize: `${Math.min(100, (count / limit) * 100)}%` }}
          />
        </span>
      )}
    </span>
  );
}
