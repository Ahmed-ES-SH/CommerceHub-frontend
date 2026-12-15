"use client";

import { useLayoutEffect, useRef } from "react";
import { motionSafeScroll } from "@/app/helpers/global/motionSafeScroll";
import type { OpenFront } from "@/app/hooks/website/useStreetFronts";

/*
  Keeps a front in view when the shopper opens it on the stacked street
  (below 820px). The window that closes above it would pull it up the screen,
  so the page first moves by the same distance, then scrolls only as far as
  the new window needs. On the wide street nothing moves.
*/
export function useFrontInView(openSlug: string, onOpenFront: OpenFront): OpenFront {
  const pressed = useRef<{ front: HTMLLIElement; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { front, top } = pressed.current;
    pressed.current = null;
    window.scrollBy({ top: front.getBoundingClientRect().top - top, behavior: "instant" });
    front.scrollIntoView({ block: "nearest", behavior: motionSafeScroll() });
  }, [openSlug]);

  return (slug, options) => {
    const front = document.getElementById(`window-${slug}`)?.closest("li");
    const street = front?.parentElement;
    if (front && street && getComputedStyle(street).flexDirection === "column") {
      pressed.current = { front, top: front.getBoundingClientRect().top };
    }
    onOpenFront(slug, options);
  };
}
