"use client";

import { useSyncExternalStore } from "react";

/** The time zone does not change while the page stands. */
function subscribe(): () => void {
  return () => {};
}

/*
  The time zone of the browser. The server cannot know it, so the page is
  prepared in UTC and both sides agree until the browser takes over, the way
  LocalTime does it.
*/
export function useBrowserTimeZone(): string {
  return useSyncExternalStore(
    subscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => "UTC",
  );
}
