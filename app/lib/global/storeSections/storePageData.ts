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
  name_ar: string;
  productIds: string[];
  count: number;
  /** The product whose photo, or line icon without any photo, the category's tile shows. */
  tileProduct: ProductCard;
};

/** The store's goods for its landing page; empty for a store that is not open. */
export type StorePageData = {
  products: ProductCard[];
  categories: StoreCategory[];
  /** The product photos that a hero or a text section can name, by `id`. */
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
