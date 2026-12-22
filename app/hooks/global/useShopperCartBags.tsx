"use client";

import { useEffect } from "react";
import { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { watchCartBags } from "@/app/lib/global/shopperCart/shopperCartStore";

/**
 * useShopperCart() for a component that shows the bags. When the first one
 * comes on screen, a saved cart is loaded again, and a guest's lines are
 * priced for as long as one is there. The header alone doesn't need that.
 */
export function useShopperCartBags() {
  useEffect(() => watchCartBags(), []);
  return useShopperCart();
}
