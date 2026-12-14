"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { focusAfterCartRemoval } from "@/app/helpers/website/cartFocus";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useCart } from "@/app/hooks/global/useCart";
import { useSession } from "@/app/hooks/global/useSession";
import { replaceCart, type CartState } from "@/app/lib/global/cartStore";
import type { Locale } from "@/app/lib/global/locales";

export function useCartPage(locale: Locale) {
  const cart = useCart();
  const session = useSession();
  const scenario = useMockScenario();
  const [dismissedScenario, setDismissedScenario] = useState<string | null>(null);
  const [removedProduct, setRemovedProduct] = useState<string | null>(null);
  const currentState = useMemo(
    () => Object.fromEntries(cart.stores.map(({ storeSlug, lines }) => [storeSlug, lines])) as CartState,
    [cart.stores],
  );
  const startsFromMock = scenario === "problems" || scenario === "merged";
  const activeScenario = startsFromMock && dismissedScenario !== scenario
    ? scenario
    : scenario === "empty" ? "empty" : "normal";
  const resolved = resolveCart(currentState, activeScenario, locale);

  useEffect(() => {
    if (!cart.hydrated || !startsFromMock || !resolved.seedState || cart.count > 0) return;
    replaceCart(resolved.seedState);
  }, [cart.count, cart.hydrated, resolved.seedState, startsFromMock]);

  const removeLine = useCallback((storeSlug: string, variantId: string, productName: string) => {
    focusAfterCartRemoval({ stores: resolved.stores, storeSlug, variantId });
    if (cart.count === 1 && startsFromMock) setDismissedScenario(scenario);
    cart.remove(storeSlug, variantId);
    setRemovedProduct(productName);
  }, [cart, resolved.stores, scenario, startsFromMock]);

  return {
    cart,
    session,
    scenario,
    resolved,
    removedProduct,
    removeLine,
  };
}
