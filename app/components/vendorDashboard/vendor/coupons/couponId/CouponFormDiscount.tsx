"use client";

import CouponFormCodeField from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormCodeField";
import CouponFormTicket from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormTicket";
import CouponFormTypeCards from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormTypeCards";
import CouponFormValueField from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormValueField";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The code, the type and the value. The first two can be chosen only once (build notes 20). */
export default function CouponFormDiscount({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.discount");

  return (
    <section
      aria-labelledby="coupon-discount"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="coupon-discount" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      {form.coupon ? (
        <CouponFormTicket coupon={form.coupon} />
      ) : (
        <>
          <CouponFormCodeField form={form} />
          <CouponFormTypeCards form={form} />
        </>
      )}
      <CouponFormValueField form={form} />
    </section>
  );
}
