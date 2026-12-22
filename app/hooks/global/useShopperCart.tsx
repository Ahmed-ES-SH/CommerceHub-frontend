"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  addToCart,
  clearCartForSignOut,
  dismissMergeNotice,
  getServerShopperCartSnapshot,
  getShopperCartSnapshot,
  reloadCart,
  removeFromCart,
  setCartQuantity,
  subscribeShopperCart,
} from "@/app/lib/global/shopperCart/shopperCartStore";

const actions = {
  add: addToCart,
  setQuantity: setCartQuantity,
  remove: removeFromCart,
  reload: reloadCart,
  dismissMergeNotice,
  clearForSignOut: clearCartForSignOut,
};

/**
 * The shopper's cart, a guest's or an account's, and what can be done with
 * it. The actions never change between renders. A component that shows a
 * guest's items or prices uses useShopperCartBags() instead.
 */
export function useShopperCart() {
  const cart = useSyncExternalStore(
    subscribeShopperCart,
    getShopperCartSnapshot,
    getServerShopperCartSnapshot,
  );
  return useMemo(() => ({ ...cart, ...actions }), [cart]);
}
