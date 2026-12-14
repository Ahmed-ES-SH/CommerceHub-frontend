import { categories } from "@/app/lib/global/mockData/categories";
import { poolPhotos, type PhotoPool } from "@/app/lib/global/mockData/images";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { CategoryRef, ImageResource, ProductVariant } from "@/app/lib/global/catalogTypes";

/** A catalog product as the mock "database" stores it. */
export type MockProduct = {
  id: string;
  slug: string;
  store_slug: string;
  name: string;
  description: string;
  category: CategoryRef | null;
  icon: ProductIconName;
  /** Extra search words, English and Arabic (the API searches server-side). */
  tags: string[];
  /** Rank in "Featured this week"; unset when not featured. */
  featured?: number;
  images: ImageResource[];
  variants: ProductVariant[];
};

/** [title, price in cents, compare-at in cents or null, units available] */
export type VariantSeed = [string, number, number | null, number];

export type ProductSeed = {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: ProductIconName;
  tags: string;
  featured?: number;
  /** Photo count (2–4), drawn from the store's photo pool. */
  photos: 2 | 3 | 4;
  /** Variant option name, e.g. "Size"; omit for a single default variant. */
  option?: string;
  /** Multiple option names, with each variant title formatted as values joined by " / ". */
  options?: string[];
  variants: VariantSeed[];
};

const categoryBySlug = new Map(
  categories.flatMap((parent) => parent.children).map((child) => [child.slug, child]),
);

/** Expands compact seeds into products with ids, SKUs and photos. */
export function defineProducts(
  storeSlug: string,
  skuPrefix: string,
  firstId: number,
  pool: PhotoPool,
  seeds: ProductSeed[],
): MockProduct[] {
  let photoCursor = 0;
  return seeds.map((seed, index) => {
    const id = firstId + index;
    const images = poolPhotos(pool, photoCursor, seed.photos, seed.name, `p${id}`);
    photoCursor += 2;
    return {
      id: String(id),
      slug: seed.slug,
      store_slug: storeSlug,
      name: seed.name,
      description: seed.description,
      category: categoryBySlug.get(seed.category) ?? null,
      icon: seed.icon,
      tags: seed.tags.split(" "),
      featured: seed.featured,
      images,
      variants: seed.variants.map(([title, price, compareAt, available], position) => ({
        id: String(id * 10 + position + 1),
        sku: `${skuPrefix}-${id}-${position + 1}`,
        title,
        attributes: seed.options
          ? title.split(" / ").map((value, attributeIndex) => ({
              name: seed.options?.[attributeIndex] ?? "",
              value,
            }))
          : seed.option
            ? [{ name: seed.option, value: title }]
            : [],
        price_cents: price,
        compare_at_price_cents: compareAt,
        available,
        position,
      })),
    };
  });
}

/** One variant per option value, all at one price: sized(["S", "M"], 6400, null, [4, 9]). */
export function sized(
  values: string[],
  price: number,
  compareAt: number | null,
  stock: number[],
): VariantSeed[] {
  return values.map((value, index) => [value, price, compareAt, stock[index] ?? 0]);
}
