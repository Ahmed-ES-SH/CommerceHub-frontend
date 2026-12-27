"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { paymentFailureOf, type PaymentFailure } from "@/app/helpers/website/checkoutFailures";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { usePageRestored } from "@/app/hooks/global/usePageRestored";
import type { Locale } from "@/app/lib/global/locales";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";
import { startCheckout } from "@/app/lib/website/checkoutRequests";
import type { CouponRefusal } from "@/app/lib/website/checkoutTypes";
import type { ShippingAddress } from "@/app/lib/website/shippingAddressSchema";

type FailedPayment = { failure: PaymentFailure; bagKey: string | null };

/** These say that the cart on screen is out of date. */
const CART_CHANGED: ReadonlySet<PaymentFailure["kind"]> = new Set(["stock", "alreadyPaid", "empty", "closed"]);

/** A message about one bag goes when the shopper has another one to pay for. */
function stillApplies({ failure, bagKey }: FailedPayment, currentKey: string | null, mustWait: boolean): boolean {
  if (failure.kind === "alreadyPaid") return true;
  if (failure.kind === "tooMany") return mustWait;
  return currentKey === null || currentKey === bagKey;
}

/**
 * Makes the order and sends the shopper to Stripe's page. The page stays
 * locked from the click until the browser leaves it, and is free again when
 * the shopper comes back.
 */
export function useCheckoutPayment({
  storeSlug,
  locale,
  currentKey,
  onCouponRefused,
  onPaid,
}: {
  storeSlug: string;
  locale: Locale;
  /** The bagKey() of the bag that can be paid for, or null. */
  currentKey: string | null;
  /** The code was refused, so no order was made. */
  onCouponRefused: (code: string, refusal: CouponRefusal) => void;
  /** An earlier order of this store turns out to be paid. */
  onPaid: () => void;
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [failed, setFailed] = useState<FailedPayment | null>(null);
  const { secondsLeft, start: startWait } = useCooldown();
  /** The attempt that may still open the payment page. Read at once, so a second click finds it. */
  const underway = useRef<symbol | null>(null);

  const release = useCallback(() => {
    underway.current = null;
    setIsOpening(false);
    // The wait goes on, so its message stays.
    setFailed((current) => (current?.failure.kind === "tooMany" ? current : null));
  }, []);

  // When the shopper leaves for another page of the site, Next.js only hides
  // this one. An answer that comes later must not take them away from there.
  useLayoutEffect(() => release, [release]);
  usePageRestored(release);

  async function pay(address: ShippingAddress, couponCode: string | null) {
    if (underway.current) return;
    const attempt = Symbol("payment");
    underway.current = attempt;
    setIsOpening(true);
    setFailed(null);

    const answer = await startCheckout(storeSlug, address, locale, couponCode);
    if (underway.current !== attempt) return;
    if (answer.kind === "ok") {
      window.location.assign(answer.data.checkoutUrl);
      return;
    }
    const failure = paymentFailureOf(answer);
    underway.current = null;
    setIsOpening(false);
    // The coupon says why itself: the message has to outlive the next total.
    if (failure.kind === "coupon" && couponCode !== null) {
      onCouponRefused(couponCode, failure);
      return;
    }
    if (failure.kind === "alreadyPaid") onPaid();
    setFailed({ failure, bagKey: currentKey });
    if (failure.kind === "tooMany") startWait(failure.seconds);
    if (CART_CHANGED.has(failure.kind)) reloadCart();
  }

  const mustWait = secondsLeft > 0;
  return {
    isOpening,
    mustWait,
    failure: failed && stillApplies(failed, currentKey, mustWait) ? failed.failure : null,
    pay,
  };
}
