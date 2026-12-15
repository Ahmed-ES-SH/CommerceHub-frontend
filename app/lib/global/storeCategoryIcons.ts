import type { ProductIconName } from "@/app/lib/global/productIcons";

/** The line icon of each top-level category, shown on a store's product tags. */
const storeCategoryIcons: Record<string, ProductIconName> = {
  clothing: "hoodie",
  "food-and-drink": "teapot",
  "home-and-kitchen": "bowl",
  stationery: "pencil",
  electronics: "headphones",
  garden: "plant",
};

/** Null for a category that has no drawing yet (admins can add categories). */
export function storeCategoryIcon(categorySlug: string): ProductIconName | null {
  return storeCategoryIcons[categorySlug] ?? null;
}
