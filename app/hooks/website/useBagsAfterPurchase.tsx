"use client";

import { useEffect, useState } from "react";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import type { CartStore } from "@/app/lib/global/cartTypes";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";

const NO_BAGS: CartStore[] = [];

/**
 * The shopper's bags once an order is confirmed: Laravel has taken what was
 * bought out of the cart, so the cart is loaded again. Until that answer is
 * here, the bag of the paid store may still hold those items and is left out.
 */
export function useBagsAfterPurchase(paidStoreSlug: string): CartStore[] {
  const [confirmedAt] = useState(() => Date.now());

  // Before useShopperCartBags(): that one finds this load on its way and doesn't start its own.
  useEffect(() => {
    reloadCart();
  }, []);

  const { owner, stores, askedAt } = useShopperCartBags();
  // A guest's lines are about to go into the account's cart, or belong to nobody here.
  if (owner !== "account") return NO_BAGS;
  return askedAt >= confirmedAt ? stores : stores.filter(({ store }) => store.slug !== paidStoreSlug);
}
