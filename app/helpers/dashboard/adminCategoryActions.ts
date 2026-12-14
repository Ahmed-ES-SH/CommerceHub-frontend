import type { AdminCategoryAction } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

export function isCategoryUsed(category: AdminCategory): boolean {
  return category.product_count > 0 || category.children.length > 0;
}

/**
  Only an unused category can be deleted, and a used one can be hidden
  (build notes 14). A hidden category that nothing uses gets both buttons,
  because both rows of the table are true for it.
*/
export function categoryActions(category: AdminCategory): AdminCategoryAction[] {
  if (isCategoryUsed(category)) return [category.is_active ? "hide" : "show"];
  return category.is_active ? ["delete"] : ["show", "delete"];
}
