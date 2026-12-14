import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  The fixed choices of the product form (build notes 6): the status cards
  and the icon a category falls back to when the product has no photo.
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

/** The columns of the options list from lg: option, SKU, price, old price, stock, delete.
    The stock column always has room for "Adjust stock". */
export const optionRowColumns =
  "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(7rem,0.75fr)_2.75rem] lg:gap-x-3";
