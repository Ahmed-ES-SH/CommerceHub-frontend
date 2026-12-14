import { categories } from "@/app/lib/global/mockData/categories";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";

/*
  The categories a product may sit in (data-model.md, Product.category_id): the
  visible second level of the platform's tree.
*/

/** GET /vendor/categories: the categories of the product form. */
export async function getVendorCategories(): Promise<CategoryRef[]> {
  return categories.flatMap((parent) => parent.children);
}
