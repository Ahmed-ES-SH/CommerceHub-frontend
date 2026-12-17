"use client";

import MoneyField from "@/app/components/global/form/MoneyField";
import TextField from "@/app/components/global/form/TextField";
import CouponFormDateField from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormDateField";
import CouponFormSwitch from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormSwitch";
import { couponFieldIds } from "@/app/helpers/dashboard/couponFormFocus";
import { couponDateHint, couponUsesText } from "@/app/helpers/dashboard/couponFormText";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The rules of the coupon, all optional, and its switch (build notes 20). */
export default function CouponFormRules({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.rules");
  const { coupon, values, timing, readOnly, clock } = form;

  return (
    <section
      aria-labelledby="coupon-form-rules"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="coupon-form-rules" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <MoneyField
        id={couponFieldIds.minSubtotalCents}
        label={t.minimum}
        hint={t.minimumHint}
        error={form.errorOf("minSubtotalCents")}
        value={values.minSubtotalCents}
        reportUnreadable
        onValueChange={(cents) => form.change("minSubtotalCents", cents)}
        onBlur={() => form.leave("minSubtotalCents")}
        readOnly={readOnly}
        autoComplete="off"
      />
      <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-3">
        <CouponFormDateField form={form} name="startDay" label={t.start} />
        <CouponFormDateField form={form} name="endDay" label={t.end} />
      </div>
      <p id="coupon-date-hint" className="-mt-2 text-[0.85rem] text-dusk-ink">
        {couponDateHint(clock, t)}
      </p>
      <TextField
        id={couponFieldIds.usageLimit}
        label={t.limit}
        hint={coupon && couponUsesText(coupon.used_count, timing.usage_limit, clock.locale, t)}
        error={form.errorOf("usageLimit")}
        type="text"
        inputMode="numeric"
        dir="ltr"
        autoComplete="off"
        value={values.usageLimit}
        onChange={(event) => form.change("usageLimit", event.target.value)}
        onBlur={() => form.leave("usageLimit")}
        readOnly={readOnly}
      />
      <CouponFormSwitch form={form} />
    </section>
  );
}
