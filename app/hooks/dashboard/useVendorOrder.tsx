"use client";

import { useLayoutEffect, useState } from "react";
import {
  changeVendorOrder,
  type VendorOrderNotice,
  type VendorOrderOutcome,
  type VendorOrderQuestion,
} from "@/app/helpers/dashboard/changeVendorOrder";
import { useChangeThenRefresh } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";

/*
  The question about one order (a delivery step or the cancellation) and what
  the page says once it is answered. The question stays after its dialog
  closes, so the dialog keeps its words while it goes.
*/
export default function useVendorOrder(orderNumber: string, locale: Locale) {
  const { run, busy, outcome, clear } = useChangeThenRefresh<VendorOrderOutcome>();
  const [question, setQuestion] = useState<VendorOrderQuestion | null>(null);
  const [asked, setAsked] = useState(false);
  // The same object as long as the outcome is, so an effect may watch it.
  const notice: VendorOrderNotice | null =
    outcome?.kind === "done" || outcome?.kind === "refusal" ? outcome : null;

  // Next.js keeps a page that was left, and an open dialog must not come back with it.
  useLayoutEffect(() => () => setAsked(false), []);

  function ask(next: VendorOrderQuestion) {
    // A new question replaces the answer to the last one.
    clear();
    setQuestion(next);
    setAsked(true);
  }

  return {
    question,
    open: asked && notice === null,
    ask,
    close: () => setAsked(false),
    confirm: () => {
      if (question) void run(() => changeVendorOrder(question, orderNumber, locale));
    },
    busy,
    error: outcome?.kind === "dialogError" ? outcome.text : null,
    notice,
  };
}
