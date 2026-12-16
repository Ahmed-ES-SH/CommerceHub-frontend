"use client";

import { useEffect } from "react";
import { takeStartedOrder } from "@/app/helpers/website/startedOrders";
import { useCart } from "@/app/hooks/global/useCart";
import { useSession } from "@/app/hooks/global/useSession";
import type { PaymentOutcome } from "@/app/helpers/website/paymentOutcome";

/*
  Takes what the order bought out of the bag it came from. The checkout's own
  record is the proof this browser started the order, so a shared link, a
  refresh or an old order leaves the bag alone; an item added since stays.
*/
export function useRemoveBoughtItems({
  outcome,
  orderNumber,
}: {
  /** The server's answer, never the review state's. */
  outcome: PaymentOutcome;
  orderNumber: string;
}) {
  const { hydrated, stores, setQty } = useCart();
  const session = useSession();

  useEffect(() => {
    if (outcome !== "confirmed" || !hydrated || session.status !== "signedIn") return;
    const started = takeStartedOrder(orderNumber);
    if (!started) return;
    const bag = stores.find((group) => group.storeSlug === started.storeSlug);
    for (const bought of started.lines) {
      const line = bag?.lines.find((item) => item.variantId === bought.variantId);
      if (!line) continue;
      setQty(started.storeSlug, line.variantId, line.qty - bought.qty);
    }
  }, [hydrated, orderNumber, outcome, session.status, setQty, stores]);
}
