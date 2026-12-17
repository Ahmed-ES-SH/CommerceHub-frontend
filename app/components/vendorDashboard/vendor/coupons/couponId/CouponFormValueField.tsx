"use client";

import PillButton from "@/app/components/global/PillButton";
import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import MoneyField from "@/app/components/global/form/MoneyField";
import CouponFormFreeItems from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormFreeItems";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { couponFieldIds } from "@/app/helpers/dashboard/couponFormFocus";
import { readPercentBps } from "@/app/helpers/dashboard/couponFormInput";
import { coversWholeCart } from "@/app/helpers/dashboard/couponFormValues";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const QUICK_PERCENTS = [10, 15, 20] as const;

/* The percentage or the amount, whichever the type asks for, with quick percentages and the "items are free" hint. */
export default function CouponFormValueField({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.discount");
  const { values, rules, readOnly, clock } = form;
  const percentBps = values.type === "percentage" ? readPercentBps(values.percent) : null;
  const hint = rules && coversWholeCart(rules) && (
    <CouponFormFreeItems locale={clock.locale} discount={rules} />
  );

  if (values.type === "fixed") {
    return (
      <MoneyField
        id={couponFieldIds.amountCents}
        label={t.amount}
        hint={hint}
        error={form.errorOf("amountCents")}
        value={values.amountCents}
        reportUnreadable
        onValueChange={(cents) => form.change("amountCents", cents)}
        onBlur={() => form.leave("amountCents")}
        readOnly={readOnly}
        autoComplete="off"
        required
      />
    );
  }

  return (
    <>
      <FieldWrapper
        id={couponFieldIds.percent}
        label={t.percentage}
        hint={hint}
        error={form.errorOf("percent")}
      >
        {(controlProps) => (
          <div className="relative col-span-2" dir="ltr">
            <input
              {...controlProps}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              required
              value={values.percent}
              readOnly={readOnly}
              onChange={(event) => form.change("percent", event.target.value)}
              onBlur={() => form.leave("percent")}
              className={cn(FIELD_CONTROL_CLASS, "h-12 pe-10")}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 font-bold text-dusk-ink"
            >
              %
            </span>
          </div>
        )}
      </FieldWrapper>
      {!readOnly && (
        <div role="group" aria-label={t.quickLabel} className="flex flex-wrap items-center gap-2">
          {QUICK_PERCENTS.map((percent) => {
            const pressed = percentBps === percent * 100;
            return (
              <PillButton
                key={percent}
                variant="lineSmall"
                aria-pressed={pressed}
                className={cn(
                  "min-h-9 px-3 pointer-coarse:min-h-11",
                  pressed &&
                    "border-night-ink bg-night-ink text-canvas-white hover:bg-night-ink hover:text-canvas-white",
                )}
                onClick={() => form.change("percent", String(percent))}
              >
                <span className="tnum" dir="ltr">
                  {formatNumber(percent, clock.locale)}%
                </span>
              </PillButton>
            );
          })}
        </div>
      )}
    </>
  );
}
