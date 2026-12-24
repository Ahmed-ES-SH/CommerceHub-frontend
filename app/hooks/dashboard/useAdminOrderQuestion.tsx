"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useState } from "react";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useChangeThenRefresh, type ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";

export type AdminOrderOutcome<Closed, Problem> =
  /** The dialog closes and `text` is said. */
  | { kind: "closed"; text: Closed }
  /** The demo admin can't change anything. */
  | { kind: "demo" }
  /** Nothing was saved: the dialog stays open and says why. */
  | { kind: "error"; text: Problem };

/*
  One question of the order page at a time, about `subject`. The dialog stays
  busy until the page was read again. Then it closes and `announce()` runs, once
  the dialog's own effects are done, so it can move the focus.
*/
export function useAdminOrderQuestion<Subject extends string, Closed, Problem>(
  announce: (text: Closed, subject: Subject) => void,
) {
  const { run, busy, outcome, clear } = useChangeThenRefresh<AdminOrderOutcome<Closed, Problem>>();
  const demoReadOnly = useAdminDemoReadOnly();
  const [subject, setSubject] = useState<Subject | null>(null);

  // Next.js keeps a page that was left, and an old question must not come back with it.
  useLayoutEffect(() => () => setSubject(null), []);

  const settle = useEffectEvent((ended: AdminOrderOutcome<Closed, Problem>) => {
    if (ended.kind === "demo") demoReadOnly("DEMO_READ_ONLY");
    else if (ended.kind === "closed" && subject !== null) announce(ended.text, subject);
  });
  useEffect(() => {
    if (outcome) settle(outcome);
  }, [outcome]);

  return {
    /** What the open dialog asks about; null when no dialog is open. */
    subject: !outcome || outcome.kind === "error" ? subject : null,
    busy,
    problem: outcome?.kind === "error" ? outcome.text : null,
    ask(next: Subject) {
      clear();
      setSubject(next);
    },
    close: () => setSubject(null),
    send(change: () => Promise<ChangeEnd<AdminOrderOutcome<Closed, Problem>>>) {
      void run(change);
    },
  };
}
