"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useState } from "react";
import { decideAdminFeatured } from "@/app/helpers/dashboard/decideAdminFeatured";
import { focusFirst } from "@/app/helpers/dashboard/focusFirst";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import type { AdminFeaturedSearch } from "@/app/hooks/dashboard/useAdminFeaturedSearch";
import { useChangeThenRefresh } from "@/app/hooks/dashboard/useChangeThenRefresh";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type {
  AdminFeaturedLists,
  AdminFeaturedPress,
  AdminFeaturedProblem,
  AdminFeaturedResult,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import type { VendorFeaturedStatus } from "@/app/lib/dashboard/vendorTypes";

type DecisionEnd = { press: AdminFeaturedPress; result: AdminFeaturedResult };

/** The problems that are said in a toast, after which the page was read again. */
const PROBLEM_TEXTS = { ILLEGAL_TRANSITION: "changed", GONE: "gone", NO_ANSWER: "unconfirmed" } as const;

/** What takes the focus when the pressed button is gone: the first of these that stands on the page. */
function focusTargets({ place, product }: AdminFeaturedPress): string[] {
  if (place === "search") return [ADMIN_FEATURED_IDS.result(product.id)];
  if (place === "now") return [ADMIN_FEATURED_IDS.nowTitle];
  if (place === "next") return [ADMIN_FEATURED_IDS.nextTitle];
  return [ADMIN_FEATURED_IDS.waitingTitle, ADMIN_FEATURED_IDS.nextTitle];
}

/** The page is read again unless it is certain that nothing was saved. */
function readsAgain(result: AdminFeaturedResult): boolean {
  return result.ok || (result.code !== "FAILED" && result.code !== "DEMO_READ_ONLY");
}

/*
  The four decisions about a product (build notes 14). Reject and Remove ask
  first. One decision at a time: it is sent, the lists are read again from the
  server, and only then does the page say how it ended. The question stays after
  its dialog closes, so the dialog keeps its words while it goes.
*/
export function useAdminFeaturedDecisions(
  search: Pick<AdminFeaturedSearch, "isOpen" | "close" | "markDecided">,
) {
  const locale = useLocale();
  const t = useTranslation("featured.messages");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const requestFocus = useFocusRequest(focusFirst);
  const { run, busy, outcome, clear } = useChangeThenRefresh<DecisionEnd>();
  const [sent, setSent] = useState<AdminFeaturedPress | null>(null);
  const [question, setQuestion] = useState<AdminFeaturedPress | null>(null);
  const [asked, setAsked] = useState(false);

  // Next.js keeps a page that was left, and an open dialog must not come back with it.
  useLayoutEffect(() => () => setAsked(false), []);

  // Nothing was saved: the button or the dialog that was pressed says so.
  const failed = outcome && !outcome.result.ok && outcome.result.code === "FAILED" ? outcome.press : null;
  const open = asked && (!outcome || failed !== null);

  const doneMessage = ({ decision, product }: AdminFeaturedPress) =>
    formatMessage(t[decision], { name: isolate(product.name) });

  function sayDone(press: AdminFeaturedPress, status: VendorFeaturedStatus) {
    // The search says its message inside its dialog.
    if (press.place === "search") search.markDecided(press.product.id, status);
    else showToast(doneMessage(press), null);
    requestFocus(focusTargets(press));
  }

  function sayProblem(press: AdminFeaturedPress, problem: Exclude<AdminFeaturedProblem, "FAILED">) {
    const searchWasOpen = search.isOpen;
    search.close();
    if (problem === "DEMO_READ_ONLY") demoReadOnly(problem);
    else showToast(t[PROBLEM_TEXTS[problem]], null);
    if (searchWasOpen) requestFocus([ADMIN_FEATURED_IDS.searchOpen]);
    // After a demo refusal the pressed button is still there.
    else if (problem !== "DEMO_READ_ONLY") requestFocus(focusTargets(press));
  }

  const settle = useEffectEvent(({ press, result }: DecisionEnd) => {
    if (result.ok) sayDone(press, result.data.featured_status);
    else if (result.code !== "FAILED") sayProblem(press, result.code);
  });
  useEffect(() => {
    if (outcome) settle(outcome);
  }, [outcome]);

  function send(press: AdminFeaturedPress) {
    void run(async () => {
      setSent(press);
      const result = await decideAdminFeatured(press.product.id, press.decision, locale);
      return { outcome: { press, result }, refresh: readsAgain(result) };
    });
  }

  /** Forgets the question and the last message. */
  function dismiss() {
    setAsked(false);
    clear();
  }

  function press(next: AdminFeaturedPress) {
    if (busy) return;
    if (next.decision === "reject" || next.decision === "unfeature") {
      clear();
      setQuestion(next);
      setAsked(true);
      return;
    }
    // A question that went through is still "asked"; this decision must not reopen it.
    setAsked(false);
    send(next);
  }

  function close() {
    // The dialog also reports the close that the page itself asked for.
    if (busy || !open) return;
    dismiss();
  }

  return {
    busy,
    pending: busy ? sent : null,
    failed,
    question,
    open,
    searchDone: outcome?.result.ok && outcome.press.place === "search" ? doneMessage(outcome.press) : null,
    press,
    send,
    close,
    dismiss,
  };
}

/** What the sections of the page get: the decisions and the server's lists. */
export type AdminFeaturedState = ReturnType<typeof useAdminFeaturedDecisions> & {
  lists: AdminFeaturedLists;
};
