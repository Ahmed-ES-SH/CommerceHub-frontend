"use client";

import { createContext, useContext } from "react";
import type { CartLine } from "@/app/lib/website/cartStore";

export type CartStoreGroup = { storeSlug: string; lines: readonly CartLine[] };

/** The latest add, so the header count can bump and the bag can hop. */
export type CartAddEvent = { storeSlug: string; productSlug: string; seq: number };

export type CartApi = {
  /** One group per store, in the order the stores were added. */
  stores: CartStoreGroup[];
  /** Total units across every bag. */
  count: number;
  /** False until the saved cart has been read on the client. */
  hydrated: boolean;
  lastAdd: CartAddEvent | null;
  add: (storeSlug: string, productSlug: string, variantId: string, qty?: number) => void;
  setQty: (storeSlug: string, variantId: string, qty: number) => void;
  remove: (storeSlug: string, variantId: string) => void;
  clearStore: (storeSlug: string) => void;
  clear: () => void;
  /** Units in one store's bag. */
  storeCount: (storeSlug: string) => number;
};

export const CartContext = createContext<CartApi | null>(null);

/** The guest cart. Needs <CartProvider> (mounted by the website layout). */
export function useCart(): CartApi {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart() needs <CartProvider> above it");
  return cart;
}
