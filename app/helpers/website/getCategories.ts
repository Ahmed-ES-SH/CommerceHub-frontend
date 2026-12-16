import { mockCategories } from "@/app/lib/global/mockData";
import type { CategoryTree } from "@/app/lib/global/catalogTypes";

/** GET /categories: the platform category tree. */
export async function getCategories(): Promise<CategoryTree[]> {
  return mockCategories;
}

/** The top-level category a `?category=` value names, or null when it names none. */
export function findCategory(
  categories: CategoryTree[],
  slug: string | null | undefined,
): CategoryTree | null {
  return categories.find((category) => category.slug === slug) ?? null;
}
