"use client";

import Money from "@/app/components/global/Money";
import VendorCouponStatus from "@/app/components/vendorDashboard/shared/VendorCouponStatus";
import VendorCouponActions from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponActions";
import VendorCouponCode from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponCode";
import VendorCouponDiscount from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDiscount";
import VendorCouponUses from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponUses";
import type { VendorCouponRowsProps } from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsTable";
import { couponDates } from "@/app/helpers/dashboard/couponText";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The coupons as a list, for phones and tablets (build notes 20): the code and
  the discount, the status, then the minimum, the dates and the uses with a
  small label each, and the buttons. Nothing scrolls sideways.
*/
export default function VendorCouponsList({
  clock,
  items,
  readOnly,
  switching,
  onToggle,
  onDelete,
}: VendorCouponRowsProps) {
  const t = useTranslation("coupons");
  const { locale } = clock;
  const label = "text-[0.84rem] text-dusk-ink";
  const value = "tnum m-0 text-[0.95rem] text-night-ink";

  return (
    <ul aria-labelledby="all-coupons" className="m-0 flex list-none flex-col divide-y divide-kerb-line p-0 xl:hidden">
      {items.map((coupon) => (
        <li key={coupon.id} className="flex flex-col gap-3.5 py-5 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <VendorCouponCode code={coupon.code} />
            <p className="tnum font-heading text-[1.15rem] font-extrabold text-night-ink">
              <VendorCouponDiscount locale={locale} coupon={coupon} />
            </p>
          </div>
          <div>
            <VendorCouponStatus coupon={coupon} now={clock.now} />
          </div>
          <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            <div>
              <dt className={label}>{t.columns.minimum}</dt>
              <dd className={value}>
                {coupon.min_subtotal_cents ? (
                  <Money cents={coupon.min_subtotal_cents} locale={locale} />
                ) : (
                  t.noMinimum
                )}
              </dd>
            </div>
            <div>
              <dt className={label}>{t.columns.dates}</dt>
              <dd className={value}>{couponDates(coupon, clock, t.dates)}</dd>
            </div>
            <div>
              <dt className={label}>{t.columns.used}</dt>
              <dd className="m-0">
                <VendorCouponUses locale={locale} coupon={coupon} />
              </dd>
            </div>
          </dl>
          <VendorCouponActions
            locale={locale}
            coupon={coupon}
            layout="stack"
            readOnly={readOnly}
            busy={switching.includes(coupon.id)}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}
