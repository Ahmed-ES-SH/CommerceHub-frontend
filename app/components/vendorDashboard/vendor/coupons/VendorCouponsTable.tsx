"use client";

import Money from "@/app/components/global/Money";
import VendorCouponStatus from "@/app/components/vendorDashboard/shared/VendorCouponStatus";
import VendorCouponActions from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponActions";
import VendorCouponCode from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponCode";
import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import VendorCouponUses from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponUses";
import { couponDates, type CouponClock } from "@/app/helpers/dashboard/couponText";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import { cn } from "@/app/lib/global/utils";

export type VendorCouponRowsProps = {
  clock: CouponClock;
  items: Coupon[];
  /** A suspended store may look at its coupons and change nothing. */
  readOnly: boolean;
  /** The coupons whose switch waits for its answer. */
  switching: string[];
  onToggle: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
};

/* The coupons as a table, for the wide screens (build notes 20). Narrower screens read them as a list. */
export default function VendorCouponsTable({
  clock,
  items,
  readOnly,
  switching,
  onToggle,
  onDelete,
}: VendorCouponRowsProps) {
  const t = useTranslation("coupons");
  const head = "px-2 py-3 text-start text-[0.88rem] font-bold text-night-ink";

  return (
    <div className="hidden overflow-x-auto xl:block">
      <table aria-labelledby="all-coupons" className="w-full border-collapse text-start">
        <thead>
          <tr className="bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-xl ps-4")}>{t.columns.code}</th>
            <th scope="col" className={head}>{t.columns.discount}</th>
            <th scope="col" className={head}>{t.columns.minimum}</th>
            <th scope="col" className={head}>{t.columns.dates}</th>
            <th scope="col" className={head}>{t.columns.used}</th>
            <th scope="col" className={head}>{t.columns.status}</th>
            <th scope="col" className={cn(head, "rounded-e-xl pe-4")}>
              <span className="sr-only">{t.columns.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {items.map((coupon) => (
            <tr key={coupon.id} className="h-[88px]">
              <th scope="row" className="ps-4 pe-2 text-start font-normal">
                <VendorCouponCode code={coupon.code} />
              </th>
              <td className="tnum px-2 font-heading text-[1.1rem] font-extrabold whitespace-nowrap text-night-ink">
                <VendorCouponDiscount locale={clock.locale} coupon={coupon} />
              </td>
              <td className="tnum px-2 text-[0.95rem] text-night-ink">
                {coupon.min_subtotal_cents ? (
                  <Money cents={coupon.min_subtotal_cents} locale={clock.locale} />
                ) : (
                  t.noMinimum
                )}
              </td>
              <td className="tnum px-2 text-[0.92rem] text-night-ink">{couponDates(coupon, clock, t.dates)}</td>
              <td className="px-2">
                <VendorCouponUses locale={clock.locale} coupon={coupon} />
              </td>
              <td className="px-2">
                <VendorCouponStatus coupon={coupon} now={clock.now} />
              </td>
              <td className="ps-2 pe-4">
                <VendorCouponActions
                  locale={clock.locale}
                  coupon={coupon}
                  layout="row"
                  readOnly={readOnly}
                  busy={switching.includes(coupon.id)}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
