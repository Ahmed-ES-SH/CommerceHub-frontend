"use client";

import SwitchField from "@/app/components/global/form/SwitchField";
import { couponFieldIds } from "@/app/helpers/dashboard/couponFormFocus";
import { couponSwitchHint } from "@/app/helpers/dashboard/couponFormText";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The switch in one row, with what it means for shoppers right now. For a new
  coupon the bar at the bottom says that, because nobody can use it before it
  is added. A read-only switch is not registered: react-hook-form reads a
  disabled checkbox as unchecked.
*/
export default function CouponFormSwitch({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.switch");
  const { coupon, timing, clock, storeWaiting, readOnly } = form;
  const id = couponFieldIds.isActive;
  // A suspended store's coupons only look usable, so its form says nothing about shoppers.
  const hint = coupon && !readOnly ? couponSwitchHint(timing, clock, storeWaiting, t) : undefined;

  return (
    <div className="border-t border-kerb-line pt-4">
      <SwitchField
        id={id}
        label={t.label}
        hint={hint}
        checked={form.values.isActive}
        {...(readOnly ? { disabled: true } : form.isActiveField)}
      />
    </div>
  );
}
