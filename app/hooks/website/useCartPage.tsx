"use client";

import { useState } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { focusAfterCartRemoval } from "@/app/helpers/website/cartFocus";
import { useSession } from "@/app/hooks/global/useSession";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useLoweredQuantities } from "@/app/hooks/website/useLoweredQuantities";
import { useNoLongerSoldItems } from "@/app/hooks/website/useNoLongerSoldItems";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";

export function useCartPage() {
  const cart = useShopperCartBags();
  const session = useSession();
  const { showToast } = useToast();
  const changeTexts = useTranslation("cart.changes");
  const noLongerSold = useNoLongerSoldItems(cart);
  const { lowered, forgetLowered } = useLoweredQuantities(cart);
  const [removedProduct, setRemovedProduct] = useState<string | null>(null);

  /** Says in the toast why a change turned out differently. True when it was saved as asked. */
  async function changeQuantity({ store }: CartStore, item: CartItem, quantity: number): Promise<boolean> {
    forgetLowered(item.variantId);
    const outcome = await cart.setQuantity(item.variantId, quantity);
    if (outcome.kind === "saved") return true;
    const names = { product: isolate(item.productName), store: isolate(store.name) };
    showToast(formatMessage(changeTexts[outcome.kind], { ...names, ...outcome }), null);
    return false;
  }

  async function removeItem(group: CartStore, item: CartItem) {
    focusAfterCartRemoval(cart.stores, group.store.slug, item.variantId);
    const isRemoved = await changeQuantity(group, item, 0);
    if (isRemoved) setRemovedProduct(item.productName);
  }

  return {
    cart,
    signedOut: session.status === "signedOut",
    noLongerSold,
    lowered,
    removedProduct,
    changeQuantity,
    removeItem,
  };
}

export type CartPageState = ReturnType<typeof useCartPage>;
