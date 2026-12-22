"use client";

import { useCallback, useEffect, useState } from "react";
import { bagKey, hasEnoughStock } from "@/app/helpers/website/checkoutBag";
import { quoteFailureOf, type QuoteFailure } from "@/app/helpers/website/checkoutFailures";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { usePageRestored } from "@/app/hooks/global/usePageRestored";
import type { Locale } from "@/app/lib/global/locales";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";
import { fetchCheckoutQuote, type CheckoutAnswer } from "@/app/lib/website/checkoutRequests";
import type { CheckoutQuote, QuoteTotals } from "@/app/lib/website/checkoutTypes";

/** A quote of another bag than the one on screen is a failure: the cart changed elsewhere. */
function failureOf(answer: CheckoutAnswer<CheckoutQuote>, askedKey: string): QuoteFailure | null {
  if (answer.kind !== "ok") return quoteFailureOf(answer);
  const { items } = answer.data;
  return bagKey(items) === askedKey && hasEnoughStock(items) ? null : { kind: "failed" };
}

/**
 * Laravel's totals for the bag on screen, asked once per bag and again when
 * the shopper comes back to the page. `currentKey` is the bagKey() of the
 * saved bag, or null while it can't be paid for: nothing is asked then.
 */
export function useCheckoutQuote({
  storeSlug,
  locale,
  currentKey,
}: {
  storeSlug: string;
  locale: Locale;
  currentKey: string | null;
}) {
  /** The last good ones, maybe of an older bag. */
  const [lastTotals, setLastTotals] = useState<QuoteTotals | null>(null);
  /** The answer about one bag, until the next question. */
  const [answered, setAnswered] = useState<{ key: string; failure: QuoteFailure | null } | null>(null);
  const [round, setRound] = useState(0);
  const { secondsLeft, start: startWait } = useCooldown();

  // Also runs when Next.js shows the hidden page again.
  useEffect(() => {
    if (currentKey === null) return;
    let isNewest = true;
    void fetchCheckoutQuote(storeSlug, locale).then((answer) => {
      if (!isNewest) return;
      const failure = failureOf(answer, currentKey);
      if (answer.kind === "ok" && !failure) setLastTotals(answer.data.totals);
      setAnswered({ key: currentKey, failure });
      if (failure?.kind === "tooMany") startWait(failure.seconds);
      // Laravel sees another bag, or none. If the cart comes back the same, nothing is asked again.
      else if (failure && (answer.kind === "ok" || failure.kind !== "failed")) reloadCart();
    });
    return () => {
      isNewest = false;
      setAnswered(null);
    };
  }, [storeSlug, locale, currentKey, round, startWait]);

  const askAgain = useCallback(() => setRound((current) => current + 1), []);
  usePageRestored(askAgain);

  function retry() {
    reloadCart();
    askAgain();
  }

  const current = answered?.key === currentKey ? answered : null;
  return {
    lastTotals,
    /** The totals are Laravel's for exactly this bag. */
    isReady: current !== null && current.failure === null,
    isAsking: currentKey !== null && current === null,
    failure: current?.failure ?? null,
    /** "Try again" has to wait. */
    mustWait: secondsLeft > 0,
    retry,
  };
}
