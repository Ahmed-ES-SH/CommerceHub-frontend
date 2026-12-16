"use client";

import { useEffect, useState } from "react";
import StreetFront from "@/app/components/website/shared/StreetFront";
import StreetNote from "@/app/components/website/shared/StreetNote";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useFrontInView } from "@/app/hooks/website/useFrontInView";
import type { OpenFront } from "@/app/hooks/website/useStreetFronts";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

// The entrance: shutters start rolling up 450ms after load, 110ms apart, for 800ms.
const ENTRANCE_START_MS = 450;
const ENTRANCE_STAGGER_MS = 110;
const SHUTTER_MS = 800;

export type StreetProps = {
  /** Every store, in the street's fixed order. */
  stores: StoreCard[];
  /** Each store's window products, by store slug. */
  windows: Record<string, ProductCard[]>;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  /** Every match for `term`, grouped by store slug. */
  hitsByStore: Record<string, ProductCard[]>;
  openSlug: string;
  /** True once the shopper opened a front by hand during this search. */
  picked: boolean;
  /** Bumps each time a window opens, to pass its shutter down and up. */
  passKey: number;
  onOpenFront: OpenFront;
  /** Where the street note's "See every match" link leads. */
  matchesHref: string;
};

/*
  The street (DESIGN.md, The Street): every front in a fixed order on one
  Night Ink kerb and a strip of road, then the live street note. Stores with
  nothing for the search keep their place behind a lowered shutter.
*/
export default function Street({
  stores,
  windows,
  term,
  hitsByStore,
  openSlug,
  picked,
  passKey,
  onOpenFront,
  matchesHref,
}: StreetProps) {
  const t = useTranslation("street");
  const [entering, setEntering] = useState(true);
  const openByHand = useFrontInView(openSlug, onOpenFront);
  const anyHits = Boolean(term) && stores.some((store) => hitsByStore[store.slug]?.length);

  useEffect(() => {
    const total = ENTRANCE_START_MS + ENTRANCE_STAGGER_MS * (stores.length - 1) + SHUTTER_MS;
    const timer = setTimeout(() => setEntering(false), total);
    return () => clearTimeout(timer);
  }, [stores.length]);

  return (
    <div className="site-wrap mt-[46px]">
      <ul
        id="street"
        aria-label={t.label}
        className="flex h-[440px] scroll-mt-24 gap-3 [overflow-anchor:none] max-lg:gap-2 max-md:h-auto max-md:flex-col lg:pointer-coarse:h-[460px]"
      >
        {stores.map((store, index) => (
          <StreetFront
            key={store.slug}
            store={store}
            open={store.slug === openSlug}
            term={term}
            hits={term ? (hitsByStore[store.slug] ?? []) : []}
            anyHits={anyHits}
            picked={picked}
            passKey={passKey}
            display={windows[store.slug] ?? []}
            entranceDelay={entering ? ENTRANCE_START_MS + index * ENTRANCE_STAGGER_MS : null}
            onOpen={openByHand}
          />
        ))}
      </ul>
      <div aria-hidden="true" className="kerb relative z-4 -mx-2.5" />
      <div aria-hidden="true" className="-mx-2.5 h-[22px] rounded-b-md bg-pavement-deep" />
      <StreetNote
        stores={stores}
        openSlug={openSlug}
        term={term}
        hitsByStore={hitsByStore}
        matchesHref={matchesHref}
      />
    </div>
  );
}
