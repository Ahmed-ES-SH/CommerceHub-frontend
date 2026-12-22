"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { useVisitEnd } from "@/app/hooks/website/useVisitEnd";
import type { CartItem } from "@/app/lib/global/cartTypes";

type NeededCart = Pick<ReturnType<typeof useShopperCart>, "stores" | "owner" | "setQuantity">;

export type LoweredQuantity = { from: number; to: number };

/** By variant id. */
export type LoweredQuantities = Readonly<Record<string, LoweredQuantity>>;

function itemsAboveStock(stores: NeededCart["stores"]): CartItem[] {
  return stores
    // The quantities of a store that is updating may not be the saved ones.
    .filter((group) => group.canSell && !group.updating)
    .flatMap((group) => group.items)
    .filter((item) => item.available > 0 && item.available < item.quantity);
}

/**
 * Saves the lower quantity of a line when less than that is left (plan 03,
 * D5), and returns what changed, so the page can say it by the line.
 */
export function useLoweredQuantities({ stores, owner, setQuantity }: NeededCart) {
  const [lowered, setLowered] = useState<LoweredQuantities>({});
  /**
   * The lines tried in this visit. One stays in here whatever the answer is,
   * so it is never tried twice. "settled": its answer came, or no longer matters.
   */
  const attempts = useRef(new Map<string, "waiting" | "settled">());

  useEffect(() => {
    for (const { variantId, quantity, available } of itemsAboveStock(stores)) {
      if (attempts.current.has(variantId)) continue;
      attempts.current.set(variantId, "waiting");
      // Laravel lowers an account's line itself: it knows the stock of this moment.
      void setQuantity(variantId, owner === "account" ? quantity : available).then((outcome) => {
        if (attempts.current.get(variantId) !== "waiting") return;
        attempts.current.set(variantId, "settled");
        const guestQuantity = owner === "guest" ? available : null;
        const to = outcome.kind === "limited" ? outcome.quantity : guestQuantity;
        if (to !== null) setLowered((current) => ({ ...current, [variantId]: { from: quantity, to } }));
      });
    }
  }, [stores, owner, setQuantity]);

  /** The shopper changes the line now, so its message no longer applies. */
  const forgetLowered = useCallback((variantId: string) => {
    if (attempts.current.has(variantId)) attempts.current.set(variantId, "settled");
    setLowered((current) =>
      Object.fromEntries(Object.entries(current).filter(([loweredId]) => loweredId !== variantId)),
    );
  }, []);

  useVisitEnd(
    useCallback(() => {
      attempts.current.clear();
      setLowered({});
    }, []),
  );

  return { lowered, forgetLowered };
}
