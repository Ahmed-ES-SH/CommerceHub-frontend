"use client";

import { useCallback, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { CartContext, type CartAddEvent, type CartApi } from "@/app/hooks/website/useCart";
import {
  getCartSnapshot,
  getServerCartSnapshot,
  subscribeCart,
  withoutStore,
  withQty,
  writeCart,
} from "@/app/lib/website/cartStore";

// The guest cart for every website page. Read it with useCart().
export default function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, getServerCartSnapshot);
  const hydrated = useSyncExternalStore(subscribeCart, () => true, () => false);
  const [lastAdd, setLastAdd] = useState<CartAddEvent | null>(null);

  const add = useCallback<CartApi["add"]>((storeSlug, productSlug, variantId, qty = 1) => {
    writeCart((current) => withQty(current, storeSlug, { productSlug, variantId }, (n) => n + qty));
    setLastAdd((previous) => ({ storeSlug, productSlug, seq: (previous?.seq ?? 0) + 1 }));
  }, []);

  const setQty = useCallback<CartApi["setQty"]>((storeSlug, variantId, qty) => {
    writeCart((current) => {
      const line = current[storeSlug]?.find((item) => item.variantId === variantId);
      return line ? withQty(current, storeSlug, line, () => qty) : current;
    });
  }, []);

  const remove = useCallback<CartApi["remove"]>(
    (storeSlug, variantId) => setQty(storeSlug, variantId, 0),
    [setQty],
  );

  const clearStore = useCallback<CartApi["clearStore"]>((storeSlug) => {
    writeCart((current) => withoutStore(current, storeSlug));
  }, []);

  const clear = useCallback(() => writeCart(() => ({})), []);

  const api = useMemo<CartApi>(() => {
    const stores = Object.entries(cart).map(([storeSlug, lines]) => ({ storeSlug, lines }));
    const unitsIn = (lines: readonly { qty: number }[]) => lines.reduce((sum, line) => sum + line.qty, 0);
    return {
      stores,
      count: stores.reduce((sum, group) => sum + unitsIn(group.lines), 0),
      hydrated,
      lastAdd,
      add,
      setQty,
      remove,
      clearStore,
      clear,
      storeCount: (storeSlug) => unitsIn(cart[storeSlug] ?? []),
    };
  }, [cart, hydrated, lastAdd, add, setQty, remove, clearStore, clear]);

  return <CartContext value={api}>{children}</CartContext>;
}
