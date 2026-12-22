"use client";

import { useCallback, useMemo, useState } from "react";
import { focusAfterCartRemoval } from "@/app/helpers/website/cartFocus";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { useCart } from "@/app/hooks/global/useCart";
import { useSession } from "@/app/hooks/global/useSession";
import type { CartState } from "@/app/lib/global/cartStore";
import type { Locale } from "@/app/lib/global/locales";

export function useCartPage(locale: Locale) {
  const cart = useCart();
  const session = useSession();
  const [removedProduct, setRemovedProduct] = useState<string | null>(null);
  const currentState = useMemo(
    () => Object.fromEntries(cart.stores.map(({ storeSlug, lines }) => [storeSlug, lines])) as CartState,
    [cart.stores],
  );
  const resolved = resolveCart(currentState, "normal", locale);

  const removeLine = useCallback((storeSlug: string, variantId: string, productName: string) => {
    focusAfterCartRemoval({ stores: resolved.stores, storeSlug, variantId });
    cart.remove(storeSlug, variantId);
    setRemovedProduct(productName);
  }, [cart, resolved.stores]);

  return {
    cart,
    session,
    resolved,
    removedProduct,
    removeLine,
  };
}
