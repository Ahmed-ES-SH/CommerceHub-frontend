import type { ImageResource, ProductCard, StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What a landing page section needs beyond its own props. The storefront
  loads it once on the server and the page builder preview keeps it in
  memory, so a section never loads data itself and works in both.
*/

/** A category the store sells in, with the products it holds there. */
export type StoreCategory = {
  id: string;
  slug: string;
  name: string;
  productIds: string[];
  count: number;
  /** The first product in the store's display order, for the tile's photo or icon. */
  firstProduct: ProductCard;
};

/** The store's goods for its landing page; empty for a store that is not open. */
export type StorePageData = {
  products: ProductCard[];
  categories: StoreCategory[];
  /** Every photo of every product of the store, for the hero and text photos. */
  photos: ImageResource[];
};

/** What the product grid receives, so its caller never repeats itself. */
export type StoreGridProps = {
  products: ProductCard[];
  categories: StoreCategory[];
  locale: Locale;
  store: StoreRef;
  showFilter: boolean;
};
