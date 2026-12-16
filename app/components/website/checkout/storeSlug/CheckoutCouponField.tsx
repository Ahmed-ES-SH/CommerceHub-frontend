"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import CheckoutCouponApplied from "@/app/components/website/checkout/storeSlug/CheckoutCouponApplied";
import PillButton from "@/app/components/global/PillButton";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { sampleCouponMinimumCents, type CouponErrorCode } from "@/app/helpers/website/mockApplyCoupon";
import type { CheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const CODE_ID = "checkout-coupon";
const REMOVE_ID = "checkout-coupon-remove";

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
  locked,
  storeName,
  locale,
  className,
}: {
  coupon: CheckoutCoupon;
  /** The payment page is opening, so the total may not change any more. */
  locked: boolean;
  storeName: string;
  locale: Locale;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const [code, setCode] = useState("");
  const [open, setOpen] = useState(false);
  const requestFocus = useFocusRequest();
  const errorText = couponErrorText(coupon.error, t, storeName, locale);
  const showField = open || errorText !== null;
  const appliedText =
    coupon.applied &&
    richMessage(t.couponApplied, {
      code: <bdi>{coupon.applied.code}</bdi>,
      discount: `${formatNumber(coupon.applied.percent, locale)}%`,
    });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const accepted = await coupon.apply(code);
    // The answer takes the form or its disabled button away from the focus. A
    // shopper who moved on to another field meanwhile is left alone.
    const focused = document.activeElement;
    if (focused !== document.body && !form.contains(focused)) return;
    requestFocus([accepted ? REMOVE_ID : CODE_ID]);
  }

  function openField() {
    setOpen(true);
    requestFocus([CODE_ID]);
  }

  function remove() {
    // The field comes back in place of the applied coupon, so the focus goes there.
    setOpen(true);
    coupon.remove();
    requestFocus([CODE_ID]);
  }

  return (
    <div className={className}>
      <div role="status" className="sr-only">
        {coupon.answered && (appliedText ?? errorText ?? t.couponRemoved)}
      </div>
      {coupon.applied ? (
        <CheckoutCouponApplied text={appliedText} removeId={REMOVE_ID} locked={locked} onRemove={remove} />
      ) : showField ? (
        <form onSubmit={submit} noValidate className="flex flex-col gap-2">
          <FieldWrapper id={CODE_ID} label={t.couponCode} error={errorText}>
            {(controlProps) => (
              <div className="col-span-2 flex gap-2">
                <input
                  {...controlProps}
                  name="coupon"
                  value={code}
                  disabled={locked}
                  onChange={(event) => setCode(event.target.value)}
                  placeholder={t.couponPlaceholder}
                  className={cn(FIELD_CONTROL_CLASS, "h-12 min-w-0 flex-1")}
                />
                <PillButton type="submit" variant="line" disabled={coupon.applying || locked} className="min-h-12 shrink-0">
                  {coupon.applying ? t.applyingCoupon : t.applyCoupon}
                </PillButton>
              </div>
            )}
          </FieldWrapper>
        </form>
      ) : (
        <button
          type="button"
          aria-expanded={false}
          onClick={openField}
          className="-my-3 flex min-h-11 items-center font-semibold text-awning-cobalt underline underline-offset-4"
        >
          {t.haveCoupon}
        </button>
      )}
    </div>
  );
}
