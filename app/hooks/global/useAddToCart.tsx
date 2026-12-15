"use client";

import { useCallback } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useCart } from "@/app/hooks/global/useCart";
import { useToast } from "@/app/hooks/global/useToast";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

/**
 * Adds a product to its store's bag and says so in the toast
 * ("Added Ramen bowl to your Copper Kettle bag"). Uses the card's default
 * variant unless another variant id is given.
 */
export function useAddToCart() {
  const { add } = useCart();
  const { showToast } = useToast();
  const added = useTranslation("common.toast.added");

  return useCallback(
    (product: ProductCard, variantId = product.default_variant_id, qty = 1) => {
      if (!variantId) return;
      add(product.store.slug, product.slug, variantId, qty);
      showToast(formatMessage(added, { product: isolate(product.name), store: isolate(product.store.name) }));
    },
    [add, showToast, added],
  );
}
