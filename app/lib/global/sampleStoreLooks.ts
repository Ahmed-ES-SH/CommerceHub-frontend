import type { CategoryRef, StoreHeroImage } from "@/app/lib/global/catalogTypes";
import type { ClosedFrontShop } from "@/app/lib/global/streetFront";

/*
  How the demo stores look, by web address (DESIGN.md, Demo stores). The API
  keeps no photo or category for a store, so these fill the place, and the
  error page draws its street from them without asking the API. Only stores
  belong here: this file travels to the browser with the error page.
*/

/** Free Unsplash photos (https://unsplash.com/license), one for each subject. */
const HERO_PHOTO_IDS = {
  knit: "1517841905240-472988babdf9",
  tea: "1544787219-7f47ccb76574",
  ceramic: "1525974160448-038dacadcc71",
  paper: "1585336261022-680e295ce3fe",
  tech: "1558618666-fcd25c85cd64",
  plant: "1525498128493-380d1990a112",
} as const;

/** A wide storefront photo. */
export function heroPhoto(
  subject: keyof typeof HERO_PHOTO_IDS,
  alt: string,
  idPrefix: string,
): StoreHeroImage {
  return {
    id: `${idPrefix}-hero`,
    url: `https://images.unsplash.com/photo-${HERO_PHOTO_IDS[subject]}?w=2400&h=1000&q=80&auto=format&fit=crop`,
    alt_text: alt,
    width: 2400,
    height: 1000,
    sort_order: 0,
  };
}

/** A main category. Of a store's category only the slug and the name are read. */
function category(slug: string, name: string): CategoryRef {
  return { id: "", slug, name };
}

type SampleStoreLook = ClosedFrontShop & { hero_image: StoreHeroImage };

/** In street order. Each set of colors passes the Contrast Pair Rule. */
export const sampleStreetStores: SampleStoreLook[] = [
  {
    slug: "northwind-knits",
    name: "Northwind Knits",
    category: category("clothing", "Clothing"),
    theme: {
      primary_color: "#0f766e",
      on_color: "#ffffff",
      text_color: "#0e6f67",
      tint_color: "#d5ece8",
      face: "zilla-slab",
    },
    hero_image: heroPhoto("knit", "Folded wool knitwear", "northwind-knits"),
  },
  {
    slug: "salt-lane-tea",
    name: "Salt Lane Tea",
    category: category("food-and-drink", "Food and drink"),
    theme: {
      primary_color: "#c9e4ca",
      on_color: "#1c3b22",
      text_color: "#2f6b3a",
      tint_color: "#e8f3e8",
      face: "young-serif",
    },
    hero_image: heroPhoto("tea", "Loose-leaf tea and a cup", "salt-lane-tea"),
  },
  {
    slug: "copper-kettle",
    name: "Copper Kettle",
    category: category("home-and-kitchen", "Home and kitchen"),
    theme: {
      primary_color: "#c8461e",
      on_color: "#ffffff",
      text_color: "#b23b0b",
      tint_color: "#fbe1d6",
      face: "big-shoulders",
    },
    hero_image: heroPhoto("ceramic", "Handmade stoneware on a shelf", "copper-kettle"),
  },
  {
    slug: "paper-and-pine",
    name: "Paper & Pine",
    category: category("stationery", "Stationery"),
    theme: {
      primary_color: "#2e3a59",
      on_color: "#ffffff",
      text_color: "#2e3a59",
      tint_color: "#e0e4ef",
      face: "courier-prime",
    },
    hero_image: heroPhoto("paper", "Notebooks and pens on a desk", "paper-and-pine"),
  },
  {
    slug: "byte-bazaar",
    name: "Byte Bazaar",
    category: category("electronics", "Electronics"),
    theme: {
      primary_color: "#7c3aed",
      on_color: "#ffffff",
      text_color: "#6d28d9",
      tint_color: "#ece3fd",
      face: "silkscreen",
    },
    hero_image: heroPhoto("tech", "Desk electronics and cables", "byte-bazaar"),
  },
  {
    slug: "moss-and-mortar",
    name: "Moss & Mortar",
    category: category("garden", "Garden"),
    theme: {
      primary_color: "#f4b6c2",
      on_color: "#4a1b28",
      text_color: "#a8324e",
      tint_color: "#fbe4e9",
      face: "fredoka",
    },
    hero_image: heroPhoto("plant", "Houseplants in clay pots", "moss-and-mortar"),
  },
];

/** Suspended, so it stands on no street; its past orders still show its category. */
export const sampleSuspendedStore = {
  slug: "rusty-spoke",
  // The nearest of the main categories: none covers a workshop.
  category: category("garden", "Garden"),
  hero_image: heroPhoto("tech", "Rusty Spoke workshop", "rusty-spoke"),
};
