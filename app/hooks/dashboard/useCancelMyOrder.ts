"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import {
  cancelMyOrder,
  type CancelNotice,
  type CancelOutcome,
  type CancelQuestion,
} from "@/app/helpers/dashboard/cancelMyOrder";
import { useChangeThenRefresh } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";

/** The question about one order, and what the page says once it is answered. */
export default function useCancelMyOrder(orderNumber: string, locale: Locale) {
  const router = useRouter();
  const { run, busy, outcome, clear } = useChangeThenRefresh<CancelOutcome>();
  const [question, setQuestion] = useState<CancelQuestion | null>(null);
  // The same object as long as the outcome is, so an effect may watch it.
  const notice: CancelNotice | null =
    outcome?.kind === "success" || outcome?.kind === "refusal" ? outcome : null;

  // Next.js keeps a page that was left, and its dialog must not be open when it comes back.
  useLayoutEffect(() => () => setQuestion(null), []);

  // The order may have moved on while the shopper was in another tab.
  useEffect(() => {
    function checkOrderWhenVisible() {
      // Without a connection, a refresh would load the whole page.
      if (document.visibilityState === "visible" && navigator.onLine) router.refresh();
    }
    document.addEventListener("visibilitychange", checkOrderWhenVisible);
    return () => document.removeEventListener("visibilitychange", checkOrderWhenVisible);
  }, [router]);

  function ask(next: CancelQuestion) {
    // A new question replaces the answer to the last one.
    clear();
    setQuestion(next);
  }

  return {
    question,
    isOpen: question !== null && notice === null,
    ask,
    close: () => setQuestion(null),
    confirm: () => {
      if (question) void run(() => cancelMyOrder(question, orderNumber, locale));
    },
    busy,
    error: outcome?.kind === "dialogError" ? outcome.text : null,
    notice,
  };
}

export type CancelState = ReturnType<typeof useCancelMyOrder>;
