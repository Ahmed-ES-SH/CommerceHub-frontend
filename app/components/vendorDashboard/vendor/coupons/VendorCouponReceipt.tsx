"use client";

import { Ticket } from "lucide-react";
import VendorCouponTotals from "@/app/components/vendorDashboard/shared/VendorCouponTotals";
import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderTotals } from "@/app/lib/global/orderTypes";

/* The applied coupon and the totals of one cart, as the checkout page lists them. */
export default function VendorCouponReceipt({
  locale,
  coupon,
  totals,
}: {
  locale: Locale;
  coupon: Coupon;
  totals: OrderTotals;
}) {
  const t = useTranslation("coupons.preview");

  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-xl border border-kerb-line bg-canvas-white p-5">
      <p className="flex items-center justify-between gap-3 rounded-md border border-night-ink bg-pavement-deep px-3.5 py-2 text-[0.95rem] font-bold text-night-ink">
        <span className="min-w-0 wrap-anywhere">
          {richMessage(t.applied, {
            code: <bdi dir="ltr">{coupon.code}</bdi>,
            discount: <VendorCouponDiscount locale={locale} coupon={coupon} />,
          })}
        </span>
        <Ticket className="size-[18px] shrink-0" aria-hidden="true" focusable="false" />
      </p>
      <VendorCouponTotals locale={locale} totals={totals} totalLabel={t.total} />
    </div>
  );
}
