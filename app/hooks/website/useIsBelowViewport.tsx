"use client";

import { useEffect, useState, type RefObject } from "react";

/** True while the element is below the viewport; null until the observer answers. */
export function useIsBelowViewport(ref: RefObject<Element | null>) {
  const [below, setBelow] = useState<boolean | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setBelow(!entry.isIntersecting && entry.boundingClientRect.top > 0);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return below;
}
