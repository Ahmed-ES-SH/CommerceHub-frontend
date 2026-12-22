"use client";

import { useCallback, useEffect, useState } from "react";

const TICK_MS = 1000;

/*
  A wait before something may be pressed again. start(30) begins one, and the
  seconds left reach zero and stay there. They are read from the clock, not
  counted: a tab in the background ticks too rarely, and a page that Next.js
  keeps hidden doesn't tick at all until the visitor comes back to it.
*/
export function useCooldown() {
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (endsAt === null) return;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) clearInterval(timer);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [endsAt]);

  // The same function on every render, so an effect may use it.
  const start = useCallback((seconds: number) => {
    setEndsAt(Date.now() + seconds * 1000);
    setSecondsLeft(seconds);
  }, []);

  return { secondsLeft, start };
}
