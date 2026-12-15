"use client";

import SwitchField from "@/app/components/global/form/SwitchField";
import { couponSwitchHint } from "@/app/helpers/dashboard/couponFormText";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The switch, with what it means for shoppers right now. For a new coupon the
  bar at the bottom says that, because nobody can use it before it is added.
*/
export default function CouponFormSwitch({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.switch");
  const { coupon, values, timing, clock, storeWaiting, readOnly } = form;

  return (
    <div className="mt-auto rounded-xl bg-pavement p-4">
      <SwitchField
        id="coupon-active"
        label={t.label}
        hint={coupon && couponSwitchHint(timing, clock, storeWaiting, t)}
        checked={values.isActive}
        onChange={(event) => form.change("isActive", event.target.checked)}
        disabled={readOnly}
      />
    </div>
  );
}
