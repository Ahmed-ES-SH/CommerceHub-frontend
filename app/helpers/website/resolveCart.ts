import { findProduct, storeBySlug, storeRef } from "@/app/helpers/website/catalogIndex";
import type { ProductIconName } from "@/app/lib/website/productIcons";
import type { StoreRef } from "@/app/lib/website/types";

/** What the cart shows for one line: name, variant, icon and unit price. */
export type CartLineDetails = {
  productName: string;
  variantTitle: string;
  icon: ProductIconName;
  unitPriceCents: number;
  available: number;
};

/*
  Synchronous lookups for the client cart. With the real API these become
  a fetch of /variants/availability plus product cards, cached client-side;
  the cart hooks are the only callers.
*/
export function resolveCartStore(storeSlug: string): StoreRef | null {
  const store = storeBySlug.get(storeSlug);
  return store ? storeRef(store) : null;
}

export function resolveCartLine(
  storeSlug: string,
  productSlug: string,
  variantId: string,
): CartLineDetails | null {
  const product = findProduct(storeSlug, productSlug);
  const variant = product?.variants.find((candidate) => candidate.id === variantId);
  if (!product || !variant) return null;
  return {
    productName: product.name,
    variantTitle: variant.title,
    icon: product.icon,
    unitPriceCents: variant.price_cents,
    available: variant.available,
  };
}
