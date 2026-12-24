"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, useTransition } from "react";

/** How one change ended, as `change()` tells it to useChangeThenRefresh(). */
export type ChangeEnd<Outcome> = {
  outcome: Outcome;
  /** The server may say something else now, so the page reads it again first. */
  refresh: boolean;
};

/**
 * One change at a time to what the page shows: send it, read the page again,
 * and only then say how it ended.
 *
 * - `run(change)`: `change()` sends the request and returns `{ outcome, refresh }`,
 *   and never throws. Set `refresh` after a success, after no usable answer and
 *   when the record changed meanwhile. Leave it off when nothing was saved, so
 *   the question can stay open with its error.
 * - `busy`: from the press until the new data is on screen. Keep the dialog
 *   open and busy, and its buttons off.
 * - `outcome`: null while busy. Then close the dialog, show the message and
 *   move the focus from it. It is the "done here" flag: what the page shows of
 *   the record comes from its props, never from an answer. It is a new value
 *   after every run when `change()` returns a new object, and it is forgotten
 *   when the visitor leaves the page. A page that keeps its own "which dialog
 *   is open" resets that then too (a useLayoutEffect cleanup), or the dialog
 *   comes back with the page.
 * - `clear()`: forgets the outcome, such as when a new question is asked.
 */
export function useChangeThenRefresh<Outcome>() {
  const router = useRouter();
  const [isSending, setSending] = useState(false);
  const [isRefreshing, startRefresh] = useTransition();
  const [ended, setEnded] = useState<{ outcome: Outcome } | null>(null);
  /** Read at once, so a second click finds it. */
  const underway = useRef(false);
  const busy = isSending || isRefreshing;

  // Next.js keeps a page that was left, and an old message must not come back with it.
  useLayoutEffect(() => () => setEnded(null), []);

  async function run(change: () => Promise<ChangeEnd<Outcome>>) {
    if (underway.current || isRefreshing) return;
    underway.current = true;
    setSending(true);
    setEnded(null);
    const { outcome, refresh } = await change();
    underway.current = false;
    setSending(false);
    setEnded({ outcome });
    // Without a connection, a refresh would load the whole page and lose the message.
    if (refresh && navigator.onLine) startRefresh(() => router.refresh());
  }

  return {
    run,
    busy,
    outcome: busy || !ended ? null : ended.outcome,
    clear: () => setEnded(null),
  };
}
