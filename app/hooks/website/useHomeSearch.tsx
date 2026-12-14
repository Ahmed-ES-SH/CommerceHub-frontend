"use client";

import { createContext, useContext, type RefObject } from "react";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

/*
  The home page's one search (DESIGN.md, The Street and Search): the awning
  form writes it; the street, its note and the featured grid read it.
*/
export type HomeSearchState = {
  stores: StoreCard[];
  windows: Record<string, ProductCard[]>;
  featured: ProductCard[];
  /** What the shopper typed. */
  query: string;
  /** The trimmed query once it is long enough to search; "" otherwise. */
  term: string;
  /** Every match across the street, in street order. */
  results: ProductCard[];
  /** Matches per store slug. */
  hitsByStore: Record<string, ProductCard[]>;
  openSlug: string;
  /** True once the shopper opened a front by hand during this search. */
  picked: boolean;
  /** Bumps each time a window opens, to pass its shutter down and up. */
  passKey: number;
  inputRef: RefObject<HTMLInputElement | null>;
  /** Runs a search; `now` skips the pause before walking to another window. */
  search: (query: string, options?: { now?: boolean }) => void;
  openFront: (slug: string, options?: { focus?: boolean }) => void;
};

export const HomeSearchContext = createContext<HomeSearchState | null>(null);

export function useHomeSearch(): HomeSearchState {
  const state = useContext(HomeSearchContext);
  if (!state) throw new Error("useHomeSearch() needs <HomeSearchProvider> above it");
  return state;
}
