import { sectionCategoryId } from "@/app/helpers/website/catalogFallback";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { StoreCategory } from "@/app/lib/global/storeSections/storePageData";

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
  the product grid filters by the ids here. Categories and products come
  from the API; the sample landing-page sections still name categories by
  the sample ids, so sectionCategoryId bridges those ids by slug.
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
        id: sectionCategoryId(category.slug, category.id),
        slug: category.slug,
        name: category.name,
        productIds: products.map((product) => product.id),
        count: products.length,
        firstProduct: products[0],
      },
    ];
  });
}
