import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  The fixed choices of the product form (build notes 6): the status cards,
  the icon a category falls back to when the product has no photo, and the
  limits the sample save honours.
*/

/** A new product may be active or a draft; only a saved one may be archived. */
export const productStatusChoices = ["active", "draft"] as const;

export const productEditStatusChoices = ["active", "draft", "archived"] as const;

/** The line icon a second-level category shows until photos arrive. */
const categoryIcons: Record<string, ProductIconName> = {
  knitwear: "hoodie",
  "hats-and-scarves": "scarf",
  "socks-and-gloves": "socks",
  tea: "tin",
  teaware: "teapot",
  "mugs-and-cups": "mug",
  "bowls-and-plates": "bowl",
  "home-decor": "vase",
  notebooks: "notebook",
  "pens-and-pencils": "pen",
  desk: "ruler",
  "cables-and-chargers": "cable",
  "desk-tech": "keyboard",
  audio: "headphones",
  houseplants: "plant",
  "garden-tools": "trowel",
};

const PRODUCT_ICON_FALLBACK: ProductIconName = "jar";

export function categoryIcon(slug: string | undefined): ProductIconName {
  if (!slug) return PRODUCT_ICON_FALLBACK;
  return categoryIcons[slug] ?? PRODUCT_ICON_FALLBACK;
}
