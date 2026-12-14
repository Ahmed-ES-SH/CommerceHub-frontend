"use client";

import { resolveCartLine, resolveCartStore, type CartLineDetails } from "@/app/helpers/website/resolveCart";
import { useCart } from "@/app/hooks/global/useCart";
import type { CartLine } from "@/app/lib/global/cartStore";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

export type CartBagLine = CartLine & CartLineDetails & { lineTotalCents: number };

/** One store's bag: its lines with names and prices, and its own subtotal. */
export type CartBagSummary = {
  store: StoreRef;
  lines: CartBagLine[];
  itemCount: number;
  subtotalCents: number;
};

/** The cart as bags, one per store, with per-store subtotals (excl. tax). */
export function useCartBags(): CartBagSummary[] {
  const { stores } = useCart();
  return stores.flatMap(({ storeSlug, lines }) => {
    const store = resolveCartStore(storeSlug);
    if (!store) return [];
    const resolved = lines.flatMap((line) => {
      const details = resolveCartLine(storeSlug, line.productSlug, line.variantId);
      return details ? [{ ...line, ...details, lineTotalCents: details.unitPriceCents * line.qty }] : [];
    });
    if (!resolved.length) return [];
    return [
      {
        store,
        lines: resolved,
        itemCount: resolved.reduce((sum, line) => sum + line.qty, 0),
        subtotalCents: resolved.reduce((sum, line) => sum + line.lineTotalCents, 0),
      },
    ];
  });
}
