"use client";

import { useState } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { addToCart } from "@/app/lib/global/shopperCart/shopperCartStore";

type ItemToAdd = {
  variantId: string;
  quantity: number;
  productName: string;
  storeName: string;
};

/**
 * Adds an item to its store's bag and says in the toast what happened
 * ("Added Ramen bowl to your Copper Kettle bag"). While `adding`, another
 * call does nothing: an add without an answer yet is never sent twice. Give
 * the button aria-disabled then, because `disabled` would take its focus away.
 */
export function useAddToCart() {
  const [adding, setAdding] = useState(false);
  const { showToast } = useToast();
  const t = useTranslation("common.toast");

  async function add({ variantId, quantity, productName, storeName }: ItemToAdd) {
    if (adding) return;
    setAdding(true);
    const outcome = await addToCart(variantId, quantity);
    setAdding(false);

    const message = formatMessage(t[outcome.kind], {
      product: isolate(productName),
      store: isolate(storeName),
      ...outcome,
    });
    const isInCart = outcome.kind === "added" || outcome.kind === "limited";
    // Without a second argument the toast links to the cart.
    showToast(message, isInCart ? undefined : null);
  }

  return { adding, add };
}
