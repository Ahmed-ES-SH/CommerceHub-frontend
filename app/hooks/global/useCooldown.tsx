"use client";

import { useEffect, useRef, useState } from "react";

/*
  A wait after each press. start() counts down from `seconds`, and the seconds
  left reach zero and stay there. The interval is cleared when the wait ends
  and when the component unmounts.
*/
export function useCooldown(seconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  function start() {
    if (timer.current) clearInterval(timer.current);
    setSecondsLeft(seconds);
    timer.current = setInterval(() => {
      setSecondsLeft((left) => Math.max(0, left - 1));
    }, 1000);
  }

  useEffect(() => {
    if (secondsLeft !== 0) return;
    const running = timer.current;
    if (running) clearInterval(running);
    timer.current = null;
  }, [secondsLeft]);

  return { secondsLeft, start };
}
