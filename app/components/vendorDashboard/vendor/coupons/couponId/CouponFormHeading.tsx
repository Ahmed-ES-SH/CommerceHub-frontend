"use client";

import PillButton from "@/app/components/global/PillButton";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import VendorCouponStatus from "@/app/components/vendorDashboard/shared/VendorCouponStatus";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { couponFormHeadingId } from "@/app/helpers/dashboard/couponFormFocus";
import { formatVendorFullDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon, CouponFormData } from "@/app/lib/dashboard/couponTypes";
import { routes } from "@/app/lib/global/routes";

/*
  The title, its status, the uses and the way back (build notes 20). A new
  coupon has neither status nor uses. The title takes the focus after
  "Discard". A saved coupon that can still run has Turn off beside it.
*/
export default function CouponFormHeading({
  data,
  form,
}: {
  data: CouponFormData;
  form: CouponFormState;
}) {
  const t = useTranslation("couponForm");
  const waiting = useTranslation("coupons.heading.waiting");
  const actions = useTranslation("coupons.actions");
  const { coupon, clock, readOnly } = form;

  function usesOf({ used_count: count }: Coupon): string {
    const used = formatPlural(t.used, count, clock.locale);
    // Uses that arrived while the form was open have a later date than the loaded one.
    if (!data.last_used_at || count !== data.coupon?.used_count) return used;
    return formatMessage(t.usedLast, {
      used,
      date: formatVendorFullDate(data.last_used_at, clock.locale),
    });
  }

  const status = coupon ? couponStatus(coupon, clock.now) : null;
  const canTurnOff = coupon !== null && !readOnly && (status === "active" || status === "scheduled");
  const description =
    coupon || data.store_status === "pending" ? (
      <>
        {coupon && <span className="tnum">{usesOf(coupon)}</span>}
        {coupon && data.store_status === "pending" && (
          <span aria-hidden="true" className="mx-2 text-dusk-ink">
            ·
          </span>
        )}
        {data.store_status === "pending" && (
          <span className="font-semibold text-night-ink">{waiting}</span>
        )}
      </>
    ) : undefined;
  const title = coupon
    ? richMessage(readOnly ? t.title.view : t.title.edit, {
        code: <bdi dir="ltr">{coupon.code}</bdi>,
      })
    : t.title.new;

  return (
    <DashboardPageHeading
      back={{ href: routes.vendor.coupons(clock.locale), label: t.back }}
      title={
        <>
          <span id={couponFormHeadingId} tabIndex={-1} className="outline-none">
            {title}
          </span>
          {coupon && (
            <>
              {" "}
              <span className="inline-block align-middle font-sans tracking-normal [font-stretch:normal]">
                <VendorCouponStatus coupon={coupon} now={clock.now} />
              </span>
            </>
          )}
        </>
      }
      description={description}
      action={
        canTurnOff && coupon ? (
          <PillButton
            variant="lineSmall"
            className="min-h-11"
            aria-label={`${actions.turnOff} ${coupon.code}`}
            aria-disabled={form.turningOff}
            onClick={() => void form.turnOff()}
          >
            {actions.turnOff}
          </PillButton>
        ) : undefined
      }
    />
  );
}
