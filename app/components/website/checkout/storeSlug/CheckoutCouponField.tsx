"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import CheckoutCouponApplied from "@/app/components/website/checkout/storeSlug/CheckoutCouponApplied";
import PillButton from "@/app/components/global/PillButton";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutCoupon } from "@/app/hooks/website/useCheckoutPricing";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import type { AppliedCoupon } from "@/app/lib/website/checkoutTypes";

/** What the coupon gives: an amount, or a percentage such as 12.5%. */
function discountText(coupon: AppliedCoupon, locale: Locale): string {
  return coupon.type === "percentage"
    ? `${formatNumber(coupon.percentBps / 100, locale)}%`
    : formatMoney(coupon.amountCents, locale);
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
  // Unique, because Next.js keeps the checkout of another store hidden in the document.
  const codeId = useId();
  const removeId = useId();
  /** What the shopper typed here; null until they do. */
  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const requestFocus = useFocusRequest();
  const rootRef = useRef<HTMLDivElement>(null);
  const { outcome, refusal } = coupon;
  const handledOutcome = useRef(outcome);
  const value = draft ?? coupon.typedCode ?? "";

  const errorText =
    refusal &&
    richMessage(t.couponErrors[refusal.reason], {
      store: <bdi>{storeName}</bdi>,
      amount: <bdi dir="ltr">{formatMoney(refusal.minSubtotalCents ?? 0, locale)}</bdi>,
    });
  const code = <bdi>{coupon.inUse}</bdi>;
  const appliedText = coupon.discount
    ? richMessage(t.couponApplied, {
        code,
        discount: <bdi dir="ltr">{discountText(coupon.discount, locale)}</bdi>,
      })
    : code;
  let announcement: ReactNode = errorText;
  if (outcome?.kind === "removed") announcement = t.couponRemoved;
  if (outcome?.kind === "applied" && coupon.discount) announcement = appliedText;

  // The answer takes the form or a disabled button away from the focus. A
  // shopper who moved on to another field meanwhile is left alone.
  useEffect(() => {
    if (outcome === handledOutcome.current) return;
    handledOutcome.current = outcome;
    // Remove moves the focus itself, at once.
    if (!outcome || outcome.kind === "removed") return;
    const focused = document.activeElement;
    const movedOn =
      focused !== document.body && !rootRef.current?.contains(focused) && !focused?.matches(":disabled");
    if (!movedOn) document.getElementById(outcome.kind === "applied" ? removeId : codeId)?.focus();
  }, [outcome, removeId, codeId]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter does no more than the button.
    if (locked || !coupon.canApply) return;
    setOpen(true);
    const next = value.trim().toUpperCase();
    if (next) {
      coupon.apply(next);
      // The code is now the coupon's to keep, so Remove brings back an empty field.
      setDraft(null);
      // The button goes off now, so the focus moves to the field.
      requestFocus([codeId]);
    } else if (refusal) {
      // An emptied field takes a refused code off.
      coupon.remove();
    }
  }

  function openField() {
    setOpen(true);
    requestFocus([codeId]);
  }

  function remove() {
    // The field comes back in place of the applied coupon, so the focus goes there.
    setOpen(true);
    coupon.remove();
    requestFocus([codeId]);
  }

  return (
    <div ref={rootRef} className={className}>
      <div role="status" className="sr-only">{announcement}</div>
      {coupon.inUse !== null ? (
        <CheckoutCouponApplied text={appliedText} removeId={removeId} locked={locked} onRemove={remove} />
      ) : open || coupon.typedCode !== null ? (
        <form onSubmit={submit} noValidate className="flex flex-col gap-2">
          <FieldWrapper id={codeId} label={t.couponCode} error={errorText}>
            {(controlProps) => (
              <div className="col-span-2 flex gap-2">
                <input
                  {...controlProps}
                  name="coupon"
                  value={value}
                  // A code reads left to right; the placeholder stays with the page.
                  dir="ltr"
                  disabled={locked || coupon.isOff}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={t.couponPlaceholder}
                  // Longer than any code: it only keeps a pasted page out of the address.
                  maxLength={64}
                  className={cn(FIELD_CONTROL_CLASS, "h-12 min-w-0 flex-1 rtl:placeholder:text-end")}
                />
                <PillButton
                  type="submit"
                  variant="line"
                  disabled={locked || !coupon.canApply}
                  className="min-h-12 shrink-0"
                >
                  {coupon.isApplying ? t.applyingCoupon : t.applyCoupon}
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
          disabled={locked || coupon.isOff}
          className="-my-3 flex min-h-11 items-center font-semibold text-awning-cobalt underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.haveCoupon}
        </button>
      )}
    </div>
  );
}
