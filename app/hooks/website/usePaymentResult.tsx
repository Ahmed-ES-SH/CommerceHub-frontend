"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PaymentView } from "@/app/helpers/website/paymentOutcome";
import { useOrderCheck } from "@/app/hooks/website/useOrderCheck";
import { usePaymentPolling } from "@/app/hooks/website/usePaymentPolling";
import { useTimeIsOver } from "@/app/hooks/website/useTimeIsOver";
import { useUnpaidOrderActions } from "@/app/hooks/website/useUnpaidOrderActions";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

/**
 * What the payment result page shows. The order leads; while it waits for
 * payment, the page asks where it stands and lets the shopper pay or cancel.
 */
export function usePaymentResult(locale: Locale, result: PaymentResult) {
  const { orderNumber, outcome, payment } = result;
  const { check, isReloading } = useOrderCheck(result, locale);
  const isTimeOver = useTimeIsOver(payment?.msLeft ?? null);
  const paymentUrl = payment && !isTimeOver ? payment.url : null;

  /** Laravel refused to cancel the paid order, whose own state still says that it waits. */
  const [paidView, setPaidView] = useState<"alreadyPaid" | "confirming" | null>(null);
  const waitingView = (outcome === "notPaid" && paidView) || outcome;
  const polling = usePaymentPolling({ isWaiting: waitingView === "confirming", isReloading, check });

  const actions = useUnpaidOrderActions({
    orderNumber,
    paymentUrl,
    locale,
    isReloading,
    check,
    onAlreadyPaid: () => setPaidView("alreadyPaid"),
  });

  const { isExhausted, startRound } = polling;
  let view: PaymentView = waitingView;
  // While it reloads, the last check has just found something new.
  if (waitingView === "confirming" && isExhausted && !isReloading) view = "takingLonger";
  if (waitingView === "notPaid" && paymentUrl === null) view = "notPayable";

  const seeOrder = useCallback(() => {
    setPaidView("confirming");
    startRound();
  }, [startRound]);

  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const previousView = useRef(view);
  // The button that had the focus is gone with the old view, so the focus
  // moves to the new heading. It stays where it is anywhere else on the page.
  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    const { activeElement, body } = document;
    if (!activeElement || activeElement === body) headingRef.current?.focus();
  }, [view]);

  return { view, actions, headingRef, checkAgain: startRound, seeOrder };
}
