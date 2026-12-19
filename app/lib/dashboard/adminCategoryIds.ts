import type { AdminCategoryAction } from "@/app/lib/dashboard/adminCategoryTypes";

/* The elements of the categories page that take the focus after a change. */
export const ADMIN_CATEGORY_IDS = {
  add: "category-add",
  name: "category-name",
  name_ar: "category-name-ar",
  listTitle: "categories-list-title",
  action: (action: AdminCategoryAction) => `category-action-${action}`,
  edit: (categoryId: string) => `category-edit-${categoryId}`,
  addInside: (mainId: string) => `category-add-inside-${mainId}`,
} as const;
