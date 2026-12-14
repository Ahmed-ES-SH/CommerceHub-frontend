"use client";

import { useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from "react";
import { searchCatalog, SEARCH_MIN_LENGTH } from "@/app/helpers/website/searchCatalog";
import { HomeSearchContext, type HomeSearchState } from "@/app/hooks/website/useHomeSearch";
import { mostMatchedFront, useStreetFronts } from "@/app/hooks/website/useStreetFronts";
import type { HomeData, ProductCard } from "@/app/lib/global/catalogTypes";

/** Pause after typing before the street walks to a store that has matches. */
const WALK_DELAY_MS = 320;
/** Enough to hold every match on the street in one page. */
const RESULTS_PER_PAGE = 96;

function searchTerm(query: string): string {
  const trimmed = query.trim();
  return trimmed.length >= SEARCH_MIN_LENGTH ? trimmed : "";
}

/*
  Owns the home search and the open window. Typing searches every store;
  stores with nothing roll their shutters down, and if the open window has
  no match the street walks to the store with the most (DESIGN.md, Motion).
*/
export default function HomeSearchProvider({ data, children }: { data: HomeData; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{ term: string; items: ProductCard[] }>({ term: "", items: [] });
  const { openSlug, passKey, openFront } = useStreetFronts(data.street_open);
  const [picked, setPicked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const walkNow = useRef(false);

  const term = searchTerm(query);
  // While a new search is in flight, keep showing the last one.
  const results = useMemo(() => (term ? result.items : []), [term, result.items]);

  useEffect(() => {
    if (!term) return;
    let current = true;
    searchCatalog(term, { perPage: RESULTS_PER_PAGE }).then((page) => {
      if (current) setResult({ term, items: page.data });
    });
    return () => {
      current = false;
    };
  }, [term]);

  const hitsByStore = useMemo(() => {
    const groups: Record<string, ProductCard[]> = {};
    for (const product of results) (groups[product.store.slug] ??= []).push(product);
    return groups;
  }, [results]);

  const walkToBestStore = useEffectEvent(() => {
    if (!result.term || result.term !== term || hitsByStore[openSlug]?.length) return undefined;
    const best = mostMatchedFront(data.stores, hitsByStore);
    if (!best) return undefined;
    return setTimeout(() => openFront(best), walkNow.current ? 0 : WALK_DELAY_MS);
  });

  useEffect(() => {
    const timer = walkToBestStore();
    return () => clearTimeout(timer);
  }, [result]);

  const state: HomeSearchState = {
    stores: data.stores,
    windows: data.windows,
    featured: data.featured,
    query,
    term,
    results,
    hitsByStore,
    openSlug,
    picked,
    passKey,
    inputRef,
    search: (next, options = {}) => {
      walkNow.current = Boolean(options.now);
      setQuery(next);
      setPicked(false);
    },
    openFront: (slug, options) => {
      setPicked(true);
      openFront(slug, options);
    },
  };

  return <HomeSearchContext value={state}>{children}</HomeSearchContext>;
}
