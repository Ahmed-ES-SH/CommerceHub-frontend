import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";

export function focusAfterCartRemoval(request: {
  stores: ResolvedCartStore[];
  storeSlug: string;
  variantId: string;
}) {
  const { stores, storeSlug, variantId } = request;
  const storeIndex = stores.findIndex((group) => group.storeSlug === storeSlug);
  const lines = stores[storeIndex]?.lines ?? [];
  const lineIndex = lines.findIndex((line) => line.variantId === variantId);
  const adjacentLine = lines[lineIndex + 1] ?? lines[lineIndex - 1];
  const nextStore = stores[storeIndex + 1];
  const targetId = adjacentLine
    ? `cart-remove-${storeSlug}-${adjacentLine.variantId}`
    : nextStore
      ? `cart-store-${nextStore.storeSlug}`
      : "cart-heading";

  requestAnimationFrame(() => document.getElementById(targetId)?.focus());
}
