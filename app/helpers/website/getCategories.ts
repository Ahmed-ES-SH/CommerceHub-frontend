import { mockCategories } from "@/app/lib/website/mockData";
import type { CategoryTree } from "@/app/lib/website/types";

/** GET /categories: the platform category tree. */
export async function getCategories(): Promise<CategoryTree[]> {
  return mockCategories;
}
