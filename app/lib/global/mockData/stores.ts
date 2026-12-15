import { categories } from "@/app/lib/global/mockData/categories";
import { heroPhoto } from "@/app/lib/global/mockData/images";
import type { CategoryRef, StoreCard } from "@/app/lib/global/catalogTypes";

/** A store without the counts the catalog derives from its products. */
export type MockStore = Omit<StoreCard, "product_count">;

/** The top-level category with this slug, without its children. */
function mainCategory(slug: string): CategoryRef {
  const found = categories.find((category) => category.slug === slug);
  if (!found) throw new Error(`Unknown category "${slug}"`);
  return { id: found.id, slug: found.slug, name: found.name };
}

/*
  The six demo stores (DESIGN.md, Demo stores), in street order. Colors,
  faces and bags are the reference values; each passes the Contrast Pair Rule.
  The seventh, Rusty Spoke, is suspended: it never sells, so it is in no
  list, no search and no street.
*/
export const mockStores: MockStore[] = [
  {
    id: "1",
    slug: "northwind-knits",
    status: "active",
    name: "Northwind Knits",
    description: "Merino knitwear, made in small runs.",
    logo: null,
    initials: "NK",
    category: mainCategory("clothing"),
    theme: {
      primary_color: "#0f766e",
      on_color: "#ffffff",
      text_color: "#0e6f67",
      tint_color: "#d5ece8",
      face: "zilla-slab",
      bag: { handle: "tote", width: 168, height: 200 },
    },
    hero_image: heroPhoto("knit", "Folded wool knitwear", "s1"),
  },
  {
    id: "2",
    slug: "salt-lane-tea",
    status: "active",
    name: "Salt Lane Tea",
    description: "Loose-leaf green and black teas.",
    logo: null,
    initials: "ST",
    category: mainCategory("food-and-drink"),
    theme: {
      primary_color: "#c9e4ca",
      on_color: "#1c3b22",
      text_color: "#2f6b3a",
      tint_color: "#e8f3e8",
      face: "young-serif",
      bag: { handle: "rope", width: 136, height: 168 },
    },
    hero_image: heroPhoto("tea", "Loose-leaf tea and a cup", "s2"),
  },
  {
    id: "3",
    slug: "copper-kettle",
    status: "active",
    name: "Copper Kettle",
    description: "Wheel-thrown mugs, bowls and plates.",
    logo: null,
    initials: "CK",
    category: mainCategory("home-and-kitchen"),
    theme: {
      primary_color: "#c8461e",
      on_color: "#ffffff",
      text_color: "#b23b0b",
      tint_color: "#fbe1d6",
      face: "big-shoulders",
      bag: { handle: "twist", width: 152, height: 184 },
    },
    hero_image: heroPhoto("ceramic", "Handmade stoneware on a shelf", "s3"),
  },
  {
    id: "4",
    slug: "paper-and-pine",
    status: "active",
    name: "Paper & Pine",
    description: "Notebooks, pens and desk goods.",
    logo: null,
    initials: "PP",
    category: mainCategory("stationery"),
    theme: {
      primary_color: "#2e3a59",
      on_color: "#ffffff",
      text_color: "#2e3a59",
      tint_color: "#e0e4ef",
      face: "courier-prime",
      bag: { handle: "twist", width: 140, height: 214 },
    },
    hero_image: heroPhoto("paper", "Notebooks and pens on a desk", "s4"),
  },
  {
    id: "5",
    slug: "byte-bazaar",
    status: "active",
    name: "Byte Bazaar",
    description: "Cables, chargers and desk tech.",
    logo: null,
    initials: "BB",
    category: mainCategory("electronics"),
    theme: {
      primary_color: "#7c3aed",
      on_color: "#ffffff",
      text_color: "#6d28d9",
      tint_color: "#ece3fd",
      face: "silkscreen",
      bag: { handle: "box", width: 176, height: 152 },
    },
    hero_image: heroPhoto("tech", "Desk electronics and cables", "s5"),
  },
  {
    id: "6",
    slug: "moss-and-mortar",
    status: "active",
    name: "Moss & Mortar",
    description: "Houseplants in handmade clay pots.",
    logo: null,
    initials: "MM",
    category: mainCategory("garden"),
    theme: {
      primary_color: "#f4b6c2",
      on_color: "#4a1b28",
      text_color: "#a8324e",
      tint_color: "#fbe4e9",
      face: "fredoka",
      bag: { handle: "rope", width: 142, height: 186 },
    },
    hero_image: heroPhoto("plant", "Houseplants in clay pots", "s6"),
  },
  {
    id: "7",
    slug: "rusty-spoke",
    status: "suspended",
    name: "Rusty Spoke",
    description: "Spokes, rims and workshop tools.",
    logo: null,
    initials: "RS",
    // The nearest of the six: no category covers a workshop.
    category: mainCategory("garden"),
    theme: {
      primary_color: "#962f10",
      on_color: "#ffffff",
      text_color: "#7c2a0d",
      tint_color: "#f7e3da",
      face: "courier-prime",
      bag: { handle: "tote", width: 160, height: 190 },
    },
    hero_image: heroPhoto("tech", "Rusty Spoke workshop", "s7"),
  },
];
