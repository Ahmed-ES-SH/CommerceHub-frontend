"use client";

import { useState } from "react";
import Street from "@/app/components/website/shared/Street";
import { mostMatchedFront, useStreetFronts, type OpenFront } from "@/app/hooks/website/useStreetFronts";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

type SearchStreetProps = {
  stores: StoreCard[];
  windows: Record<string, ProductCard[]>;
  term: string;
  hitsByStore: Record<string, ProductCard[]>;
  /** The window open when nothing matches. */
  defaultOpen: string;
};

/*
  The street above the results, answering the URL's search. It opens on the
  store with the most matches; a new search keeps the street mounted, so
  shutters fall and rise and the street walks to the best window at once
  if the open one has nothing (DESIGN.md, Motion: Search).
*/
export default function SearchStreet({ stores, windows, term, hitsByStore, defaultOpen }: SearchStreetProps) {
  const { openSlug, passKey, openFront } = useStreetFronts(mostMatchedFront(stores, hitsByStore) ?? defaultOpen);
  const [picked, setPicked] = useState(false);
  const [searched, setSearched] = useState(term);

  if (searched !== term) {
    setSearched(term);
    setPicked(false);
    const best = mostMatchedFront(stores, hitsByStore);
    if (best && !hitsByStore[openSlug]?.length) openFront(best);
  }

  const openByHand: OpenFront = (slug, options) => {
    setPicked(true);
    openFront(slug, options);
  };

  return (
    <Street
      stores={stores}
      windows={windows}
      term={term}
      hitsByStore={hitsByStore}
      openSlug={openSlug}
      picked={picked}
      passKey={passKey}
      onOpenFront={openByHand}
      matchesHref="#results"
    />
  );
}
