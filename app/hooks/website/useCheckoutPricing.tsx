"use client";

import { useCheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import { useCheckoutQuote } from "@/app/hooks/website/useCheckoutQuote";
import type { Locale } from "@/app/lib/global/locales";

export type CheckoutCoupon = ReturnType<typeof useCheckoutPricing>["coupon"];

/** What the bag of one store costs: Laravel's quote, with the shopper's code if it applies. */
export function useCheckoutPricing({
  storeSlug,
  locale,
  userId,
  currentKey,
  isSaving,
}: {
  storeSlug: string;
  locale: Locale;
  userId: number | null;
  /** The bagKey() of the bag that can be paid for, or null. */
  currentKey: string | null;
  /** The shopper's cart is being saved, so the bag is about to change. */
  isSaving: boolean;
}) {
  const coupon = useCheckoutCoupon({ userId, storeSlug, currentKey });
  const quote = useCheckoutQuote({
    storeSlug,
    locale,
    currentKey,
    code: coupon.code,
    onQuoted: coupon.onQuoted,
  });

  /** Newer totals are on their way: the last ones stay on screen until then. */
  const updating = isSaving || quote.isAsking;
  const shown = quote.isReady || updating ? quote.lastQuote : null;
  const applied = shown?.coupon?.applied ? shown.coupon : null;

  function applyCoupon(code: string) {
    coupon.apply(code);
    // The same code as the last one is a new question too.
    quote.askAgain();
  }

  return {
    quote,
    updating,
    totals: shown?.totals ?? null,
    lostFreeShipping: applied?.belowFreeShippingNotice ?? false,
    /** The code to pay with: only one that the quote for exactly this bag applied. */
    payCode: quote.isReady ? (applied?.code ?? null) : null,
    coupon: {
      inUse: coupon.inUse,
      /** What the code in use takes off, while a quote says so. */
      discount: applied && applied.code === coupon.inUse ? applied : null,
      typedCode: coupon.typedCode,
      refusal: coupon.refusal,
      isApplying: coupon.isPending && quote.isAsking,
      canApply: quote.isReady,
      /** There is nothing to price: the bag can't be paid for. */
      isOff: currentKey === null,
      outcome: coupon.outcome,
      apply: applyCoupon,
      remove: coupon.remove,
    },
    refusedAtPayment: coupon.refusedAtPayment,
    forgetCoupon: coupon.forget,
  };
}
