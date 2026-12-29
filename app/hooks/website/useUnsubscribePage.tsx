"use client";

import { useEffect, useRef, useState } from "react";
import { sendUnsubscribe, type UnsubscribeAnswer } from "@/app/helpers/website/sendUnsubscribe";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { UnsubscribeLink, UnsubscribeStore } from "@/app/lib/website/unsubscribe";

type ValidLink = Extract<UnsubscribeLink, { kind: "valid" }>;

/** A store that still has its list: a deleted one took it along. */
export type ListedStore = Exclude<UnsubscribeStore, { state: "deleted" }>;

/** Why a press didn't end the question. */
export type UnsubscribeProblem = Extract<UnsubscribeAnswer, { kind: "tooMany" | "unconfirmed" }>;

/** What the page shows. */
export type UnsubscribeView =
  | {
      kind: "question";
      email: string;
      store: ListedStore;
      sending: boolean;
      problem: UnsubscribeProblem | null;
    }
  | { kind: "done"; email: string; store: UnsubscribeStore }
  /** The link gives no address to show: it is wrong, or it couldn't be checked. */
  | Exclude<UnsubscribeLink, { kind: "valid" }>;

/** What the button has led to so far. A success keeps the link as it was pressed. */
type Press =
  | { kind: "none" }
  | { kind: "sending" }
  | { kind: "done"; link: ValidLink }
  | Exclude<UnsubscribeAnswer, { kind: "done" }>;

function viewOf(link: UnsubscribeLink, press: Press): UnsubscribeView {
  // What the press achieved stands, whatever a later read of the link says.
  if (press.kind === "done") return { kind: "done", email: press.link.email, store: press.link.store };
  if (press.kind === "wrongLink") return { kind: "wrongLink" };
  if (link.kind !== "valid") return link;
  const { email, store } = link;
  // No list is left to leave, so there is nothing to ask.
  if (store.state === "deleted") return { kind: "done", email, store };
  const problem = press.kind === "tooMany" || press.kind === "unconfirmed" ? press : null;
  return { kind: "question", email, store, sending: press.kind === "sending", problem };
}

/** The unsubscribe page (build notes 21). Opening it changes nothing; only the button does. */
export function useUnsubscribePage(link: UnsubscribeLink) {
  const locale = useLocale();
  const [press, setPress] = useState<Press>({ kind: "none" });
  const view = viewOf(link, press);

  async function unsubscribe() {
    if (link.kind !== "valid" || press.kind === "sending") return;
    setPress({ kind: "sending" });
    const answer = await sendUnsubscribe(link.request, locale);
    if (answer.kind !== "done") return setPress(answer);
    setPress({ kind: "done", link });
  }

  // Another panel replaces what was under the finger, so the heading takes the
  // focus and a screen reader reads what happened.
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const shownKind = useRef(view.kind);
  useEffect(() => {
    if (shownKind.current === view.kind) return;
    shownKind.current = view.kind;
    headingRef.current?.focus();
  }, [view.kind]);

  return { view, headingRef, unsubscribe };
}
