"use client";

import { Banknote, Check, Percent } from "lucide-react";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const types = [
  { type: "percentage", icon: Percent },
  { type: "fixed", icon: Banknote },
] as const;

/* Percentage or fixed amount, for a new coupon only (build notes 20). The chosen card also has a check. */
export default function CouponFormTypeCards({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.discount");

  return (
    <fieldset aria-describedby="coupon-type-hint" className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{t.type}</legend>
      <div className="grid grid-cols-2 gap-3">
        {types.map(({ type, icon: Icon }) => (
          <label
            key={type}
            className="relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-[1.5px] border-dusk-ink bg-canvas-white p-3 text-center font-bold text-night-ink transition-colors duration-150 has-[:checked]:border-night-ink has-[:checked]:bg-night-ink has-[:checked]:text-canvas-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-awning-cobalt"
          >
            <input
              type="radio"
              name="coupon-type"
              value={type}
              checked={form.values.type === type}
              onChange={() => form.changeType(type)}
              className="peer absolute size-px opacity-0"
            />
            <Check
              className="absolute end-3 top-3 hidden size-5 peer-checked:block"
              aria-hidden="true"
              focusable="false"
            />
            <Icon className="size-7" aria-hidden="true" focusable="false" />
            {t[type]}
          </label>
        ))}
      </div>
      <p id="coupon-type-hint" className="mt-2 text-[0.85rem] text-dusk-ink">
        {t.typeHint}
      </p>
    </fieldset>
  );
}
