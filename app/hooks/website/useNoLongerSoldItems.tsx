"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { useVisitEnd } from "@/app/hooks/website/useVisitEnd";
import type { CartAdjustment } from "@/app/lib/global/cartTypes";

type NeededCart = Pick<ReturnType<typeof useShopperCart>, "noLongerSold" | "remove">;

/**
 * Takes the lines that nobody can buy any more out of the cart, and returns
 * them for the rest of this visit, so the page can say it.
 */
export function useNoLongerSoldItems({ noLongerSold, remove }: NeededCart): CartAdjustment[] {
  const [told, setTold] = useState<CartAdjustment[]>([]);
  /** Asked once per visit, also when the request fails. The next visit tries again. */
  const removedIds = useRef(new Set<string>());

  const untold = noLongerSold.filter(
    ({ variantId }) => !told.some((adjustment) => adjustment.variantId === variantId),
  );
  // Set while rendering: the message is on screen before the line is removed below.
  if (untold.length > 0) setTold([...told, ...untold]);

  useEffect(() => {
    for (const { variantId } of told) {
      if (removedIds.current.has(variantId)) continue;
      removedIds.current.add(variantId);
      void remove(variantId);
    }
  }, [told, remove]);

  useVisitEnd(
    useCallback(() => {
      removedIds.current.clear();
      setTold([]);
    }, []),
  );

  return told;
}
