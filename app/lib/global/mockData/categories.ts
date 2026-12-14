import type { CategoryTree } from "@/app/lib/global/catalogTypes";

// Platform categories (CategoryTreeResource). Products point at a child slug.
export const categories: CategoryTree[] = [
  {
    id: "1",
    slug: "clothing",
    name: "Clothing",
    children: [
      { id: "11", slug: "knitwear", name: "Knitwear" },
      { id: "12", slug: "hats-and-scarves", name: "Hats and scarves" },
      { id: "13", slug: "socks-and-gloves", name: "Socks and gloves" },
    ],
  },
  {
    id: "2",
    slug: "food-and-drink",
    name: "Food and drink",
    children: [
      { id: "21", slug: "tea", name: "Tea" },
      { id: "22", slug: "teaware", name: "Teaware" },
    ],
  },
  {
    id: "3",
    slug: "home-and-kitchen",
    name: "Home and kitchen",
    children: [
      { id: "31", slug: "mugs-and-cups", name: "Mugs and cups" },
      { id: "32", slug: "bowls-and-plates", name: "Bowls and plates" },
      { id: "33", slug: "home-decor", name: "Home decor" },
    ],
  },
  {
    id: "4",
    slug: "stationery",
    name: "Stationery",
    children: [
      { id: "41", slug: "notebooks", name: "Notebooks" },
      { id: "42", slug: "pens-and-pencils", name: "Pens and pencils" },
      { id: "43", slug: "desk", name: "Desk" },
    ],
  },
  {
    id: "5",
    slug: "electronics",
    name: "Electronics",
    children: [
      { id: "51", slug: "cables-and-chargers", name: "Cables and chargers" },
      { id: "52", slug: "desk-tech", name: "Desk tech" },
      { id: "53", slug: "audio", name: "Audio" },
    ],
  },
  {
    id: "6",
    slug: "garden",
    name: "Garden",
    children: [
      { id: "61", slug: "houseplants", name: "Houseplants" },
      { id: "62", slug: "garden-tools", name: "Garden tools" },
    ],
  },
];
