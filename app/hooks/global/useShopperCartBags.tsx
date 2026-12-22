"use client";

import { useEffect } from "react";
import { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { watchCartBags } from "@/app/lib/global/shopperCart/shopperCartStore";

/**
 * useShopperCart() for a component that shows the bags. While one is on
 * screen, Laravel prices a guest's lines; the header alone doesn't need that.
 */
export function useShopperCartBags() {
  useEffect(() => watchCartBags(), []);
  return useShopperCart();
}
