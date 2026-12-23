import { mockAllStores, mockCategories, mockProducts } from "@/app/lib/global/mockData";
import { heroPhoto } from "@/app/lib/global/mockData/images";
import type { CategoryRef, StoreHeroImage, StoreStatus } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  Frontend-only stand-ins for catalogue fields the API does not send yet
  (decision D2: product icon and store category; a public store card also has
  no status or hero image). Sample data by slug is the first choice and a
  neutral value the second. Delete this file when the API sends these fields.
*/
const storesBySlug = new Map(mockAllStores.map((store) => [store.slug, store]));
const productsBySlug = new Map(mockProducts.map((product) => [product.slug, product]));
const sampleCategoryIds = new Map(
  mockCategories.flatMap((parent) =>
    parent.children.map((child) => [child.slug, child.id] as const),
  ),
);

export const NEUTRAL_CATEGORY: CategoryRef = { id: "", slug: "", name: "" };
export const NEUTRAL_STORE_STATUS: StoreStatus = "active";
export const NEUTRAL_PRODUCT_ICON: ProductIconName = "pouch";

export function sampleProductIcon(slug: string): ProductIconName {
  return productsBySlug.get(slug)?.icon ?? NEUTRAL_PRODUCT_ICON;
}

export function sampleStoreCategory(slug: string): CategoryRef {
  return storesBySlug.get(slug)?.category ?? NEUTRAL_CATEGORY;
}

export function sampleStoreStatus(slug: string): StoreStatus {
  return storesBySlug.get(slug)?.status ?? NEUTRAL_STORE_STATUS;
}

export function sampleStoreHeroImage(slug: string, name: string): StoreHeroImage {
  const sample = storesBySlug.get(slug)?.hero_image;
  return sample ?? { ...heroPhoto("knit", name, `fallback-${slug}`), is_stand_in: true };
}

/*
  Sample landing-page sections still name categories by the sample tree's
  ids. Keep that id for a matching slug so the category grid's sample picks
  find the store's real categories.
*/
export function sectionCategoryId(slug: string, fallback: string): string {
  return sampleCategoryIds.get(slug) ?? fallback;
}
