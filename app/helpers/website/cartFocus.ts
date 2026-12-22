import type { CartStore } from "@/app/lib/global/cartTypes";

/** Not "cart-heading": the home page has that one, and Next.js keeps it hidden in the document. */
export const CART_HEADING_ID = "cart-page-heading";

export const CHECKOUT_HEADING_ID = "checkout-page-heading";

export function cartStoreHeadingId(storeSlug: string): string {
  return `cart-store-${storeSlug}`;
}

export function cartRemoveButtonId(variantId: string): string {
  return `cart-remove-${variantId}`;
}

/** Waits for the next frame: what gets the focus may only be drawn by then. */
function focusSoon(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.focus());
}

/** For a control that disappears when it is used. */
export function focusCartHeading() {
  focusSoon(CART_HEADING_ID);
}

/** The same, on the checkout page. */
export function focusCheckoutHeading() {
  focusSoon(CHECKOUT_HEADING_ID);
}

/** Call it with the bags as they are before the removal. */
export function focusAfterCartRemoval(stores: CartStore[], storeSlug: string, variantId: string) {
  const storeIndex = stores.findIndex((group) => group.store.slug === storeSlug);
  const items = stores[storeIndex]?.items ?? [];
  const itemIndex = items.findIndex((item) => item.variantId === variantId);
  const neighbour = items[itemIndex + 1] ?? items[itemIndex - 1];
  const nextStore = stores[storeIndex + 1];

  if (neighbour) focusSoon(cartRemoveButtonId(neighbour.variantId));
  else if (nextStore) focusSoon(cartStoreHeadingId(nextStore.store.slug));
  else focusCartHeading();
}
