import type { ImageResource, StoreRef } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  The cart as /bff/cart and its neighbours send it: one group per store,
  priced and checked against the stock by Laravel. Ids are strings, as in
  catalogTypes.ts.
*/

/** What Laravel can change in a cart by itself. */
export const cartAdjustmentTypes = [
  "quantity_reduced",
  "removed_unavailable",
  "removed_store_unavailable",
] as const;

export type CartAdjustment = {
  variantId: string;
  /** Null when Laravel doesn't name the product, because it is no longer public. */
  productName: string | null;
  type: (typeof cartAdjustmentTypes)[number];
  from: number;
  to: number;
};

export type CartItem = {
  variantId: string;
  productSlug: string;
  productName: string;
  /** Empty for a product without options. */
  variantTitle: string;
  image: Pick<ImageResource, "url" | "alt_text"> | null;
  /** Drawn where the product has no photo. */
  icon: ProductIconName;
  quantity: number;
  unitPriceCents: number;
  compareAtPriceCents: number | null;
  /** The stock left. It can be lower than `quantity`. */
  available: number;
};

export type CartStore = {
  store: StoreRef;
  canSell: boolean;
  items: CartItem[];
  subtotalCents: number;
};

export type Cart = {
  stores: CartStore[];
  adjustments: CartAdjustment[];
  itemCount: number;
};

/** One line as Laravel takes it. Guest storage holds the same shape, so it is sent as it is. */
export type CartRequestLine = { variant_id: number; quantity: number };
