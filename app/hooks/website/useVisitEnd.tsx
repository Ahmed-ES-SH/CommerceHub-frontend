"use client";

import { useEffect, useRef } from "react";

/**
 * Calls `onEnd`, which must not change between renders, when the shopper
 * leaves the page. Next.js only hides a page then and keeps its state
 * (cacheComponents), so what belongs to one visit has to be reset.
 */
export function useVisitEnd(onEnd: () => void) {
  const ending = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    clearTimeout(ending.current);
    return () => {
      // Later, because Strict Mode also cleans up and starts again at once.
      ending.current = setTimeout(onEnd);
    };
  }, [onEnd]);
}
