"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  dismissMergeNotice,
  getServerShopperCartSnapshot,
  getShopperCartSnapshot,
  reloadCart,
  removeFromCart,
  setCartQuantity,
  subscribeShopperCart,
} from "@/app/lib/global/shopperCart/shopperCartStore";

const actions = {
  setQuantity: setCartQuantity,
  remove: removeFromCart,
  reload: reloadCart,
  dismissMergeNotice,
};

/**
 * The shopper's cart, a guest's or an account's, and the changes to what is in
 * it. The actions never change between renders. A component that shows items
 * or prices uses useShopperCartBags() instead. Adding and signing out need no
 * subscription: import addToCart() and clearCartForSignOut() from the store.
 */
export function useShopperCart() {
  const cart = useSyncExternalStore(
    subscribeShopperCart,
    getShopperCartSnapshot,
    getServerShopperCartSnapshot,
  );
  return useMemo(() => ({ ...cart, ...actions }), [cart]);
}
