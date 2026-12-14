import { getCategories } from "@/app/helpers/website/getCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

/** A category the store sells in, with the products it holds there. */
export type StoreCategory = {
  id: string;
  slug: string;
  name: string;
  productIds: string[];
  count: number;
  /** The first product in the store's display order, for the tile's photo or icon. */
  firstProduct: ProductCard;
};

/** The category the address asks for; a missing or unknown slug gives null (show everything). */
export function categoryFromQuery(
  categories: StoreCategory[],
  value: string | string[] | undefined,
): StoreCategory | null {
  const slug = typeof value === "string" ? value : null;
  return categories.find((category) => category.slug === slug) ?? null;
}

/*
  The store's categories that hold at least one product, in the platform
  tree's order. The category grid hides a category with nothing in it, and
  the product grid filters by the ids here.
  SWAP POINT: GET /stores/{slug}/categories can return this grouping once
  the API offers it; today the page asks for each category's products.
*/
export async function getStoreCategories(storeSlug: string): Promise<StoreCategory[]> {
  const tree = await getCategories();
  const children = tree.flatMap((parent) => parent.children);
  const lists = await Promise.all(
    children.map((child) => getStoreProducts(storeSlug, { category: child.slug })),
  );

  return children.flatMap((category, index) => {
    const products = lists[index]?.data ?? [];
    if (!products.length) return [];
    return [
      {
        id: category.id,
        slug: category.slug,
        name: category.name,
        productIds: products.map((product) => product.id),
        count: products.length,
        firstProduct: products[0],
      },
    ];
  });
}
