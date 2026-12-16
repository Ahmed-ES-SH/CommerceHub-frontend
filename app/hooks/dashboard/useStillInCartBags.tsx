"use client";

import { useMemo } from "react";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { useCart } from "@/app/hooks/global/useCart";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { ImageResource, StoreRef } from "@/app/lib/global/catalogTypes";
import type { CartState } from "@/app/lib/global/cartStore";
import type { ProductIconName } from "@/app/lib/global/productIcons";

export type WaitingBagPhoto = {
  key: string;
  productName: string;
  image: ImageResource | null;
  icon: ProductIconName;
};

/** One store's bag as "Still in your cart" shows it. */
export type WaitingBag = {
  storeSlug: string;
  store: StoreRef;
  photos: WaitingBagPhoto[];
  itemCount: number;
  subtotalCents: number;
};

/*
  The live cart as bags with their product photos. The cart's own provider
  gives the lines; resolveCart supplies the photos and prices for them.
*/
export function useStillInCartBags(): { hydrated: boolean; bags: WaitingBag[] } {
  const { stores, hydrated } = useCart();
  const locale = useLocale();

  const state = useMemo<CartState>(
    () => Object.fromEntries(stores.map((store) => [store.storeSlug, store.lines])),
    [stores],
  );

  const bags = useMemo<WaitingBag[]>(
    () =>
      resolveCart(state, "normal", locale).stores.map((bag) => ({
        storeSlug: bag.storeSlug,
        store: bag.store,
        photos: bag.lines.slice(0, 3).map((line) => ({
          key: line.variantId,
          productName: line.productName,
          image: line.image,
          icon: line.icon,
        })),
        itemCount: bag.itemCount,
        subtotalCents: bag.totals.subtotal_cents,
      })),
    [state, locale],
  );

  return { hydrated, bags };
}
