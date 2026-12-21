"use client";

import { useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from "react";
import { fetchSearch } from "@/app/helpers/website/fetchSearch";
import { useLocale } from "@/app/hooks/global/useLocale";
import { HomeSearchContext, type HomeSearchState } from "@/app/hooks/website/useHomeSearch";
import { mostMatchedFront, useStreetFronts } from "@/app/hooks/website/useStreetFronts";
import { SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";
import type { HomeData, ProductCard } from "@/app/lib/global/catalogTypes";

/** Pause after typing before calling /bff/search so each key doesn't fire a request. */
const DEBOUNCE_MS = 250;
/** Pause after typing before the street walks to a store that has matches. */
const WALK_DELAY_MS = 320;

type SearchResult = { term: string; items: ProductCard[]; failed: boolean };

const NO_SEARCH: SearchResult = { term: "", items: [], failed: false };

function searchTerm(query: string): string {
  const trimmed = query.trim();
  return trimmed.length >= SEARCH_MIN_LENGTH ? trimmed : "";
}

/*
  Owns the home search and the open window. Typing searches every store;
  stores with nothing roll their shutters down, and if the open window has
  no match the street walks to the store with the most (DESIGN.md, Motion).
  The page shows the last settled search, never the term still being looked
  up, so nothing says "no store sells that" before the answer is in.
*/
export default function HomeSearchProvider({ data, children }: { data: HomeData; children: ReactNode }) {
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResult>(NO_SEARCH);
  const [attempt, setAttempt] = useState(0);
  const { openSlug, passKey, openFront } = useStreetFronts(data.street_open);
  const [picked, setPicked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const walkNow = useRef(false);

  const typedTerm = searchTerm(query);
  const term = result.failed ? "" : result.term;
  const results = result.items;

  useEffect(() => {
    if (!typedTerm) return;
    let current = true;
    const controller = new AbortController();
    const delay = walkNow.current ? 0 : DEBOUNCE_MS;
    const timer = setTimeout(() => {
      const settle = (items: ProductCard[], failed: boolean) => {
        if (current) setResult({ term: typedTerm, items, failed });
      };
      fetchSearch(typedTerm, locale, controller.signal).then(
        (page) => settle(page.data, false),
        (error: unknown) => {
          if (controller.signal.aborted || (error instanceof DOMException && error.name === "AbortError")) {
            return;
          }
          settle([], true);
        },
      );
    }, delay);
    return () => {
      current = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [typedTerm, locale, attempt]);

  const retry = () => {
    setResult(NO_SEARCH);
    setAttempt((count) => count + 1);
  };

  const hitsByStore = useMemo(() => {
    const groups: Record<string, ProductCard[]> = {};
    for (const product of results) (groups[product.store.slug] ??= []).push(product);
    return groups;
  }, [results]);

  const walkToBestStore = useEffectEvent(() => {
    if (!term || term !== typedTerm || hitsByStore[openSlug]?.length) return undefined;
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
    searching: Boolean(typedTerm) && result.term !== typedTerm,
    failed: result.failed,
    retry,
    hitsByStore,
    openSlug,
    picked,
    passKey,
    inputRef,
    search: (next, options = {}) => {
      walkNow.current = Boolean(options.now);
      setQuery(next);
      setPicked(false);
      if (result.failed) retry();
      else if (!searchTerm(next)) setResult(NO_SEARCH);
    },
    openFront: (slug, options) => {
      setPicked(true);
      openFront(slug, options);
    },
  };

  return <HomeSearchContext value={state}>{children}</HomeSearchContext>;
}
