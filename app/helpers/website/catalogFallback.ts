import { sampleProductIcons } from "@/app/lib/global/sampleProductIcons";
import { heroPhoto, sampleStreetStores, sampleSuspendedStore } from "@/app/lib/global/sampleStoreLooks";
import type { CategoryRef, StoreHeroImage, StoreStatus } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  Frontend-only stand-ins for catalogue fields the API does not send yet
  (decision D2: product icon and store category; a public store card also has
  no status or hero image). Sample data by slug is the first choice and a
  neutral value the second. Delete this file when the API sends these fields.
*/
const looksBySlug = new Map(
  [...sampleStreetStores, sampleSuspendedStore].map((look) => [look.slug, look]),
);

export const NEUTRAL_CATEGORY: CategoryRef = { id: "", slug: "", name: "" };
export const NEUTRAL_STORE_STATUS: StoreStatus = "active";
export const NEUTRAL_PRODUCT_ICON: ProductIconName = "pouch";

export function sampleProductIcon(slug: string): ProductIconName {
  return sampleProductIcons.get(slug) ?? NEUTRAL_PRODUCT_ICON;
}

export function sampleStoreCategory(slug: string): CategoryRef {
  return looksBySlug.get(slug)?.category ?? NEUTRAL_CATEGORY;
}

export function sampleStoreStatus(slug: string): StoreStatus {
  return slug === sampleSuspendedStore.slug ? "suspended" : NEUTRAL_STORE_STATUS;
}

export function sampleStoreHeroImage(slug: string, name: string): StoreHeroImage {
  const sample = looksBySlug.get(slug)?.hero_image;
  return sample ?? { ...heroPhoto("knit", name, `fallback-${slug}`), is_stand_in: true };
}
