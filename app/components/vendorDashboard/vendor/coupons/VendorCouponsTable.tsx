"use client";

import SortableColumnHeader from "@/app/components/global/SortableColumnHeader";
import Money from "@/app/components/global/Money";
import VendorCouponStatus from "@/app/components/vendorDashboard/shared/VendorCouponStatus";
import VendorCouponActions from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponActions";
import VendorCouponCode from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponCode";
import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import VendorCouponUses from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponUses";
import {
  couponSortDirection,
  type CouponSort,
  type CouponSortKey,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { couponDates, type CouponClock } from "@/app/helpers/dashboard/couponText";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";

export type VendorCouponRowsProps = {
  clock: CouponClock;
  items: Coupon[];
  /** A suspended store may look at its coupons and change nothing. */
  readOnly: boolean;
  /** The coupons whose action waits for its answer. */
  switching: string[];
  onToggle: (coupon: Coupon) => void;
  onToggleFromMenu: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
};

/* The coupons as a compact table, for the wide screens (build notes 20). Narrower screens read them as a list. */
export default function VendorCouponsTable({
  clock,
  items,
  readOnly,
  switching,
  onToggle,
  onToggleFromMenu,
  onDelete,
  sort,
  sortHref,
}: VendorCouponRowsProps & {
  sort: CouponSort | null;
  sortHref: (key: CouponSortKey) => string;
}) {
  const t = useTranslation("coupons");
  const { locale, now } = clock;
  const head = "px-3 py-2 text-start text-[0.85rem] font-semibold whitespace-nowrap text-dusk-ink";

  return (
    <div className="hidden xl:block">
      <table aria-labelledby="all-coupons" className="w-full border-collapse text-start">
        <thead>
          <tr className="h-11 border-b border-kerb-line">
            <th scope="col" className={head}>{t.columns.code}</th>
            <th scope="col" className={head}>{t.columns.discount}</th>
            <th scope="col" className={head}>{t.columns.minimum}</th>
            <SortableColumnHeader
              label={t.columns.dates}
              href={sortHref("ends")}
              direction={couponSortDirection(sort, "ends")}
              className="py-2"
            />
            <SortableColumnHeader
              label={t.columns.used}
              href={sortHref("used")}
              direction={couponSortDirection(sort, "used")}
              className="py-2"
            />
            <th scope="col" className={head}>{t.columns.status}</th>
            <th scope="col" className={head}>
              <span className="sr-only">{t.columns.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {items.map((coupon) => (
            <tr key={coupon.id} className="h-16">
              <th scope="row" aria-label={coupon.code} className="px-3 py-2 text-start font-normal">
                <VendorCouponCode code={coupon.code} />
              </th>
              <td className="tnum px-3 font-heading text-[1.05rem] font-extrabold whitespace-nowrap text-night-ink">
                <VendorCouponDiscount locale={locale} coupon={coupon} />
              </td>
              <td className="tnum px-3 text-[0.92rem] text-night-ink">
                {coupon.min_subtotal_cents ? (
                  <Money cents={coupon.min_subtotal_cents} locale={locale} />
                ) : (
                  t.noMinimum
                )}
              </td>
              <td className="tnum px-3 text-[0.9rem] text-night-ink">{couponDates(coupon, clock, t.dates)}</td>
              <td className="px-3">
                <VendorCouponUses locale={locale} coupon={coupon} />
              </td>
              <td className="px-3">
                <VendorCouponStatus coupon={coupon} now={now} />
              </td>
              <td className="px-3 py-2">
                <VendorCouponActions
                  locale={locale}
                  coupon={coupon}
                  now={now}
                  layout="row"
                  readOnly={readOnly}
                  busy={switching.includes(coupon.id)}
                  onToggle={onToggle}
                  onToggleFromMenu={onToggleFromMenu}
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
