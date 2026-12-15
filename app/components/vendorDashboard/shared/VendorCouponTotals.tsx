"use client";

import Money from "@/app/components/global/Money";
import VendorCouponTotalValue from "@/app/components/vendorDashboard/shared/VendorCouponTotalValue";
import { useCouponTotalLines } from "@/app/hooks/dashboard/useCouponTotalLines";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderTotals } from "@/app/lib/global/orderTypes";

/* The totals of one cart with or without a coupon, as the checkout page lists them. */
export default function VendorCouponTotals({
  locale,
  totals,
  totalLabel,
}: {
  locale: Locale;
  totals: OrderTotals;
  totalLabel: string;
}) {
  const lines = useCouponTotalLines();

  return (
    <dl className="m-0 flex flex-col gap-2">
      {lines.map(({ line, label }) => (
        <div key={line} className="flex items-center justify-between gap-3 text-[0.95rem]">
          <dt className="text-dusk-ink">{label}</dt>
          <dd className="tnum m-0 font-semibold text-night-ink">
            <VendorCouponTotalValue locale={locale} totals={totals} line={line} />
          </dd>
        </div>
      ))}
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t-2 border-night-ink pt-3">
        <dt className="text-[1rem] font-bold text-night-ink">{totalLabel}</dt>
        <dd className="tnum m-0 font-heading text-[1.8rem] leading-none font-extrabold text-night-ink">
          <Money cents={totals.grand_total_cents} locale={locale} />
        </dd>
      </div>
    </dl>
  );
}
