"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

export type OpenFront = (slug: string, options?: { focus?: boolean }) => void;

/*
  Which front on the street stands open (DESIGN.md, The Street). Opening
  another front bumps `passKey` so its shutter passes down and up; a front
  opened by keyboard moves focus to the store name on its fascia.
*/
export function useStreetFronts(initialOpen: string) {
  const [openSlug, setOpenSlug] = useState(initialOpen);
  const [passKey, setPassKey] = useState(0);
  const focusOnOpen = useRef<string | null>(null);

  const openFront: OpenFront = (slug, options = {}) => {
    if (options.focus) focusOnOpen.current = slug;
    if (slug === openSlug) return;
    setOpenSlug(slug);
    setPassKey((key) => key + 1);
  };

  useEffect(() => {
    if (focusOnOpen.current !== openSlug) return;
    focusOnOpen.current = null;
    document.getElementById(`fascia-${openSlug}`)?.focus();
  }, [openSlug]);

  return { openSlug, passKey, openFront };
}

/** The store with the most matches, in street order on a tie; null when none match. */
export function mostMatchedFront(
  stores: StoreCard[],
  hitsByStore: Record<string, ProductCard[]>,
): string | null {
  let best: { slug: string; hits: number } | null = null;
  for (const store of stores) {
    const hits = hitsByStore[store.slug]?.length ?? 0;
    if (hits > (best?.hits ?? 0)) best = { slug: store.slug, hits };
  }
  return best?.slug ?? null;
}
