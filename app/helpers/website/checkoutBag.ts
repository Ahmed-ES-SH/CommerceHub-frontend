import type { CartItem } from "@/app/lib/global/cartTypes";

/** The same for two bags that hold the same units at the same prices. */
export function bagKey(items: readonly CartItem[]): string {
  return items
    .map((item) => `${item.variantId}:${item.quantity}:${item.unitPriceCents}`)
    .sort()
    .join(",");
}

export function hasEnoughStock(items: readonly CartItem[]): boolean {
  return items.every((item) => item.available >= item.quantity);
}
