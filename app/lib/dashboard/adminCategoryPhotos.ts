/*
  The fixed photos of the six main categories (build notes 14), by slug: a
  slug stays the same when the name changes. A new main category has none.
  Free Unsplash photos, also used by the sample products.
*/
const PHOTO_IDS: Readonly<Record<string, string>> = {
  clothing: "1434389677669-e08b4cac3105",
  "food-and-drink": "1544787219-7f47ccb76574",
  "home-and-kitchen": "1610701596007-11502861dcfa",
  stationery: "1531346878377-a5be20888e57",
  electronics: "1618384887929-16ec33fab9ef",
  garden: "1416879595882-3373a0480b5b",
};

export function adminCategoryPhoto(slug: string): string | null {
  const id = PHOTO_IDS[slug];
  return id ? `https://images.unsplash.com/photo-${id}?w=1200&h=600&q=80&auto=format&fit=crop` : null;
}
