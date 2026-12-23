"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePageRestored } from "@/app/hooks/global/usePageRestored";
import type { OrderCheck } from "@/app/hooks/website/useOrderCheck";
import { useVisitEnd } from "@/app/hooks/website/useVisitEnd";

const POLL_INTERVAL_MS = 4000;
/** The checks of one round, with failed ones. Then the page waits for the shopper. */
const POLL_LIMIT = 8;

/**
 * Checks the order again and again while its payment is awaited, and once
 * whenever the shopper comes back to the page: what is on screen then may be
 * long out of date.
 */
export function usePaymentPolling({
  isWaiting,
  isReloading,
  check,
}: {
  /** The page says that the payment is on its way. */
  isWaiting: boolean;
  isReloading: boolean;
  check: () => Promise<OrderCheck>;
}) {
  const [checks, setChecks] = useState(0);
  const isExhausted = checks >= POLL_LIMIT;
  const hasLeft = useRef(false);

  useEffect(() => {
    if (!isWaiting || isReloading || isExhausted) return;
    const timer = setTimeout(() => {
      void check().then(() => setChecks((current) => current + 1));
    }, POLL_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [isWaiting, isReloading, isExhausted, checks, check]);

  /** Starts a new round, with its first check at once. */
  const startRound = useCallback(() => {
    setChecks(1);
    void check();
  }, [check]);

  // Next.js hides a page that is left, and runs its effects again when it is back.
  useVisitEnd(
    useCallback(() => {
      hasLeft.current = true;
      setChecks(1);
    }, []),
  );
  useEffect(() => {
    if (!hasLeft.current) return;
    hasLeft.current = false;
    void check();
  }, [check]);
  usePageRestored(startRound);

  return { isExhausted, startRound };
}
