"use client";

import { useEffect } from "react";

/**
 * Calls `onRestore`, which must not change between renders, when the Back
 * button brings the whole document back from the browser's memory, as it was
 * left. Effects don't run again then.
 */
export function usePageRestored(onRestore: () => void) {
  useEffect(() => {
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) onRestore();
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [onRestore]);
}
