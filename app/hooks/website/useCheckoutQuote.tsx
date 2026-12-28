"use client";

import { useCallback, useEffect, useEffectEvent, useState } from "react";
import { bagKey, hasEnoughStock } from "@/app/helpers/website/checkoutBag";
import { quoteFailureOf, type QuoteFailure } from "@/app/helpers/website/checkoutFailures";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { usePageRestored } from "@/app/hooks/global/usePageRestored";
import { useShopperCart } from "@/app/hooks/global/useShopperCart";
import type { Locale } from "@/app/lib/global/locales";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";
import { fetchCheckoutQuote, type CheckoutAnswer } from "@/app/lib/website/checkoutRequests";
import type { CheckoutQuote, QuoteCoupon } from "@/app/lib/website/checkoutTypes";

/** A quote of another bag than the one on screen is a failure: the cart changed elsewhere. */
function failureOf(answer: CheckoutAnswer<CheckoutQuote>, askedKey: string): QuoteFailure | null {
  if (answer.kind !== "ok") return quoteFailureOf(answer);
  const { items } = answer.data;
  return bagKey(items) === askedKey && hasEnoughStock(items) ? null : { kind: "failed" };
}

type Answered = {
  key: string;
  code: string | null;
  failure: QuoteFailure | null;
  /** Laravel priced another bag than the one that was asked about. */
  isOtherBag: boolean;
};

/**
 * Laravel's quote for the bag on screen with the shopper's code, asked once for
 * each bag and code and again when the shopper comes back to the page.
 * `currentKey` is the bagKey() of the saved bag, or null while it can't be paid
 * for: nothing is asked then.
 */
export function useCheckoutQuote({
  storeSlug,
  locale,
  currentKey,
  code,
  onQuoted,
}: {
  storeSlug: string;
  locale: Locale;
  currentKey: string | null;
  code: string | null;
  /** What a good quote says about the code it was asked with. */
  onQuoted: (code: string, coupon: QuoteCoupon | null, bagKey: string) => void;
}) {
  /** The last good one, maybe of an older bag or code. */
  const [lastQuote, setLastQuote] = useState<CheckoutQuote | null>(null);
  /** The answer about one bag and code, until the next question. */
  const [answered, setAnswered] = useState<Answered | null>(null);
  const [round, setRound] = useState(0);
  const { secondsLeft, start: startWait } = useCooldown();
  const { reading } = useShopperCart();
  const report = useEffectEvent(onQuoted);

  // Also runs when Next.js shows the hidden page again.
  useEffect(() => {
    if (currentKey === null) return;
    let isNewest = true;
    void fetchCheckoutQuote(storeSlug, locale, code).then((answer) => {
      if (!isNewest) return;
      const failure = failureOf(answer, currentKey);
      if (answer.kind === "ok" && !failure) {
        setLastQuote(answer.data);
        if (code !== null) report(code, answer.data.coupon, currentKey);
      }
      setAnswered({ key: currentKey, code, failure, isOtherBag: answer.kind === "ok" && failure !== null });
      if (failure?.kind === "tooMany") startWait(failure.seconds);
      // Laravel sees another bag, or none. If the cart comes back the same, nothing is asked again.
      else if (failure && (answer.kind === "ok" || failure.kind !== "failed")) reloadCart();
    });
    return () => {
      isNewest = false;
      setAnswered(null);
    };
  }, [storeSlug, locale, currentKey, code, round, startWait]);

  const askAgain = useCallback(() => setRound((current) => current + 1), []);
  usePageRestored(askAgain);

  function retry() {
    reloadCart();
    askAgain();
  }

  const current = answered?.key === currentKey && answered.code === code ? answered : null;
  // Not a failure yet: the cart may come back as another bag, which is asked about then.
  const isRereading = current?.isOtherBag === true && reading;
  return {
    lastQuote,
    /** `lastQuote` is Laravel's answer for exactly this bag and code. */
    isReady: current !== null && current.failure === null,
    /** The total is still being worked out. */
    isAsking: currentKey !== null && (current === null || isRereading),
    failure: isRereading ? null : (current?.failure ?? null),
    /** "Try again" has to wait. */
    mustWait: secondsLeft > 0,
    askAgain,
    retry,
  };
}
