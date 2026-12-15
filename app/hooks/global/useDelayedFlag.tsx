"use client";

import { useEffect, useState } from "react";

/** True once `on` has held for `delayMs`, so a quick answer never flashes a waiting state. */
export function useDelayedFlag(on: boolean, delayMs: number): boolean {
  const [late, setLate] = useState(false);

  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => setLate(true), delayMs);
    return () => {
      clearTimeout(timer);
      setLate(false);
    };
  }, [on, delayMs]);

  return on && late;
}
