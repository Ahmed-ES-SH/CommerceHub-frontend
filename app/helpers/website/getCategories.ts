import { mockCategories } from "@/app/lib/global/mockData";
import type { CategoryTree } from "@/app/lib/global/catalogTypes";

/** GET /categories: the platform category tree. */
export async function getCategories(): Promise<CategoryTree[]> {
  return mockCategories;
}
