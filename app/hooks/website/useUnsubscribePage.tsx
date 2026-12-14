"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mockUnsubscribe } from "@/app/helpers/website/mockUnsubscribe";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import type { UnsubscribeLink, UnsubscribeStore } from "@/app/helpers/website/verifyUnsubscribeLink";

/** The page as the visitor sees it. A failed try stays on the question. */
export type UnsubscribeView = "question" | "sending" | "done" | "invalid";

/** What went wrong on the question, when it did. */
export type UnsubscribeProblem = "failed" | "tooMany" | null;

/** The states the development switch can open (research R6). */
const MOCK_VIEWS: Partial<Record<string, UnsubscribeView>> = {
  sending: "sending",
  done: "done",
  invalid: "invalid",
};

const MOCK_PROBLEMS: Partial<Record<string, Exclude<UnsubscribeProblem, null>>> = {
  failed: "failed",
  "too-many": "tooMany",
};

/** The store as the page may show it: the link's answer, or a state to preview. A link it cannot trust names no store. */
type StoreState = UnsubscribeStore["state"] | null;

function storeStateOf(link: UnsubscribeLink, scenario: string): StoreState {
  if (!link.valid) return null;
  // A deleted store has no name, no page and no list, so it cannot be previewed open.
  if (link.store.state === "deleted" || scenario === "deleted") return "deleted";
  if (scenario === "suspended") return "suspended";
  return link.store.state;
}

/** What the page shows before the visitor presses anything. */
function initialView(link: UnsubscribeLink, storeState: StoreState, scenario: string): UnsubscribeView {
  if (!link.valid || scenario === "invalid") return "invalid";
  // A deleted store has no list left, so the page opens on the result.
  if (storeState === "deleted") return "done";
  return MOCK_VIEWS[scenario] ?? "question";
}

type Decision = "done" | "failed" | "tooMany" | null;

function resolveView(
  attempt: "idle" | "sending",
  decision: Decision,
  openingView: UnsubscribeView,
): UnsubscribeView {
  if (attempt === "sending") return "sending";
  if (decision === "done") return "done";
  if (decision === null) return openingView;
  return "question";
}

function resolveProblem(
  view: UnsubscribeView,
  decision: Decision,
  scenario: string,
): UnsubscribeProblem {
  if (view !== "question") return null;
  if (decision === "failed" || decision === "tooMany") return decision;
  if (decision === null) return MOCK_PROBLEMS[scenario] ?? null;
  return null;
}

/**
 * The unsubscribe page (build notes 21). Opening it changes nothing; only the
 * button does. The scenario opens the page in a state, and from the first
 * press on the visitor's own answer decides (research R6). The scenario is
 * read on every render and never kept in state, so the first render matches
 * the server.
 */
export function useUnsubscribePage(link: UnsubscribeLink) {
  const scenario = useMockScenario();
  const [attempt, setAttempt] = useState<"idle" | "sending">("idle");
  const [decision, setDecision] = useState<Decision>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const storeState = storeStateOf(link, scenario);
  const openingView = initialView(link, storeState, scenario);
  const view = resolveView(attempt, decision, openingView);
  const problem = resolveProblem(view, decision, scenario);

  const unsubscribe = useCallback(async () => {
    if (!link.valid) return;
    setAttempt("sending");
    try {
      const answer = await mockUnsubscribe({ ...link.request, scenario });
      if (answer.ok) setDecision("done");
      else setDecision(answer.code === "TOO_MANY_TRIES" ? "tooMany" : "failed");
    } catch {
      // Nothing changed, and the page says so without claiming the visitor is
      // still on the list (build notes 21).
      setDecision("failed");
    } finally {
      setAttempt("idle");
    }
  }, [link, scenario]);

  // The result replaces the buttons under the finger, so the heading takes the
  // focus and a screen reader reads what happened.
  const previousView = useRef<UnsubscribeView>(openingView);
  useEffect(() => {
    if (previousView.current === "sending" && view === "done") headingRef.current?.focus();
    previousView.current = view;
  }, [view]);

  return {
    view,
    problem,
    storeState,
    locked: view === "sending",
    headingRef,
    unsubscribe,
  };
}
