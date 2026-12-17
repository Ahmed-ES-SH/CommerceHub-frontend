"use client";

import { useEffect, useState, type RefObject } from "react";

/*
  Whether an element is in the viewport, for bars that appear once its own
  action scrolls away. Null means the observer has not measured it yet.
*/
export function useIsInViewport(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState<boolean | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}
