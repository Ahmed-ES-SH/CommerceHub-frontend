"use client";

import { useEffect, useRef, useState } from "react";

const TICK_MS = 1000;

/**
 * True once `msLeft` has passed since the page received it. The server counts
 * the time that is left, because the browser's clock may be set wrong; here it
 * only measures how long the page has been open. It is read again and again,
 * because a timer stands still while the computer sleeps. Null: no limit.
 */
export function useTimeIsOver(msLeft: number | null): boolean {
  const limit = useRef<{ msLeft: number; endsAt: number } | null>(null);
  const [overFor, setOverFor] = useState<number | null>(null);

  useEffect(() => {
    if (msLeft === null) return;
    // Effects also run when Next.js shows the hidden page again: the time went on meanwhile.
    if (limit.current?.msLeft !== msLeft) limit.current = { msLeft, endsAt: Date.now() + msLeft };
    const { endsAt } = limit.current;
    const timer = setInterval(() => {
      if (Date.now() < endsAt) return;
      clearInterval(timer);
      setOverFor(msLeft);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [msLeft]);

  return msLeft !== null && overFor === msLeft;
}
