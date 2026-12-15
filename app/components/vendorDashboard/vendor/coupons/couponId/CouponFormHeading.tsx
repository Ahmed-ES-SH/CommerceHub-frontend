"use client";

import { ArrowLeft } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import VendorCouponStatus from "@/app/components/vendorDashboard/shared/VendorCouponStatus";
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
  The title, the uses and the status as saved (build notes 20). A new coupon
  has neither of the last two. The title takes the focus after "Discard".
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

  return (
    <header className="flex flex-col gap-4">
      <PillLink href={routes.vendor.coupons(clock.locale)} variant="lineSmall" className="min-h-11 self-start">
        <span className="inline-flex items-center gap-2">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" focusable="false" />
          {t.back}
        </span>
      </PillLink>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 id={couponFormHeadingId} tabIndex={-1} className="text-headline break-words text-night-ink">
            {coupon
              ? richMessage(readOnly ? t.title.view : t.title.edit, {
                  code: <bdi dir="ltr">{coupon.code}</bdi>,
                })
              : t.title.new}
          </h1>
          {coupon && <p className="tnum text-[0.98rem] text-dusk-ink">{usesOf(coupon)}</p>}
          {data.store_status === "pending" && (
            <p className="text-[0.98rem] font-semibold text-night-ink">{waiting}</p>
          )}
        </div>
        {coupon && <VendorCouponStatus coupon={coupon} now={clock.now} />}
      </div>
    </header>
  );
}
