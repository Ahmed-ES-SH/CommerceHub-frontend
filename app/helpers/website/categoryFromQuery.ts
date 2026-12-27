import type { StoreCategory } from "@/app/lib/global/storeSections/storePageData";

/** The category the address asks for; a missing or unknown slug gives null (show everything). */
export function categoryFromQuery(
  categories: StoreCategory[],
  value: string | string[] | undefined,
): StoreCategory | null {
  const slug = typeof value === "string" ? value : null;
  return categories.find((category) => category.slug === slug) ?? null;
}
