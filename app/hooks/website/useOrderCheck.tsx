"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useTransition } from "react";
import type { Locale } from "@/app/lib/global/locales";
import { fetchOrderState } from "@/app/lib/website/checkoutRequests";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

/** What a check found, compared with the order on screen. "failed": nobody could say. */
export type OrderCheck = "unchanged" | "changed" | "failed";

/**
 * Asks where the order stands, one question at a time: whoever asks while one
 * is on its way gets the same answer. Only an order that moved on makes the
 * page load its data again. router.refresh() is never the question itself,
 * because without a connection Next.js then loads the whole page.
 */
export function useOrderCheck(
  { orderNumber, status, paymentStatus }: Pick<PaymentResult, "orderNumber" | "status" | "paymentStatus">,
  locale: Locale,
) {
  const router = useRouter();
  const [isReloading, startReload] = useTransition();
  const question = useRef<Promise<OrderCheck> | null>(null);
  /** False while Next.js keeps the page hidden: a refresh would then load another page. */
  const isOnScreen = useRef(false);

  useEffect(() => {
    isOnScreen.current = true;
    return () => {
      isOnScreen.current = false;
    };
  }, []);

  const check = useCallback((): Promise<OrderCheck> => {
    question.current ??= fetchOrderState(orderNumber, locale).then((answer): OrderCheck => {
      question.current = null;
      if (answer.kind !== "ok") return "failed";
      if (answer.data.status === status && answer.data.paymentStatus === paymentStatus) return "unchanged";
      if (isOnScreen.current) startReload(() => router.refresh());
      return "changed";
    });
    return question.current;
  }, [orderNumber, status, paymentStatus, locale, router]);

  return { check, isReloading };
}
