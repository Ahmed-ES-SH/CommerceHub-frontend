"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import PillButton from "@/app/components/global/PillButton";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  sampleCouponMinimumCents,
  type AppliedCoupon,
  type CouponErrorCode,
} from "@/app/helpers/website/mockApplyCoupon";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type CouponTexts = {
  couponErrors: {
    invalid: string;
    expired: string;
    minimum: string;
    used: string;
    limit: string;
  };
};

/** Why the code was refused, in the words of the shopper. */
function couponErrorText(
  error: CouponErrorCode | null,
  t: CouponTexts,
  storeName: string,
  locale: Locale,
): ReactNode {
  if (!error) return null;
  if (error === "INVALID") {
    return richMessage(t.couponErrors.invalid, { store: <bdi>{storeName}</bdi> });
  }
  if (error === "EXPIRED") return t.couponErrors.expired;
  if (error === "MINIMUM") {
    return richMessage(t.couponErrors.minimum, {
      amount: <bdi dir="ltr">{formatMoney(sampleCouponMinimumCents, locale)}</bdi>,
    });
  }
  if (error === "USED") return t.couponErrors.used;
  return t.couponErrors.limit;
}

/** The coupon of the bag: the code, what it gives, and what is wrong with it. */
export default function CheckoutCouponField({
  coupon,
  error,
  applying,
  storeName,
  locale,
  onApply,
  onRemove,
  className,
}: {
  coupon: AppliedCoupon | null;
  error: CouponErrorCode | null;
  applying: boolean;
  storeName: string;
  locale: Locale;
  onApply: (code: string) => void;
  onRemove: () => void;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const [code, setCode] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply(code);
  }

  if (coupon) {
    return (
      <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
        <p className="font-semibold text-night-ink">
          {richMessage(t.couponApplied, {
            code: <bdi>{coupon.code}</bdi>,
            discount: `${formatNumber(coupon.percent, locale)}%`,
          })}
        </p>
        <button
          type="button"
          onClick={onRemove}
          className="min-h-12 px-2 font-semibold text-awning-cobalt underline underline-offset-4 sm:min-h-11"
        >
          {t.removeCoupon}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn("flex flex-col gap-2", className)}>
      <FieldWrapper
        id="checkout-coupon"
        label={t.couponCode}
        error={couponErrorText(error, t, storeName, locale)}
      >
        {(controlProps) => (
          <div className="col-span-2 flex gap-2">
            <input
              {...controlProps}
              name="coupon"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder={t.couponPlaceholder}
              className={cn(FIELD_CONTROL_CLASS, "h-12 min-w-0 flex-1")}
            />
            <PillButton type="submit" variant="line" disabled={applying} className="min-h-12 shrink-0">
              {applying ? t.applyingCoupon : t.applyCoupon}
            </PillButton>
          </div>
        )}
      </FieldWrapper>
    </form>
  );
}
