"use client";

import { useCallback, useSyncExternalStore } from "react";

const TICK_MS = 1000;

/*
  Whether a moment is still to come: true until the clock passes it. It is read
  from the clock, not counted down, because a tab in the background ticks too
  rarely. Without a moment it is false. The server can't compare clocks, so
  there a moment counts as still to come.
*/
export function useIsAhead(moment: string | null): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!moment) return () => {};
      const timer = setInterval(onChange, TICK_MS);
      return () => clearInterval(timer);
    },
    [moment],
  );

  return useSyncExternalStore(
    subscribe,
    () => moment !== null && Date.parse(moment) > Date.now(),
    () => moment !== null,
  );
}
