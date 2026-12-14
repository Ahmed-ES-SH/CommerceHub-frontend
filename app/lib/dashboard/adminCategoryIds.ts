import type { AdminCategoryAction } from "@/app/lib/dashboard/adminCategoryTypes";

/* The elements of the categories page that take the focus after a change. */
export const ADMIN_CATEGORY_IDS = {
  formTitle: "category-form-title",
  name: "category-name",
  name_ar: "category-name-ar",
  save: "category-save",
  listTitle: "categories-list-title",
  action: (action: AdminCategoryAction) => `category-action-${action}`,
  edit: (categoryId: string) => `category-edit-${categoryId}`,
} as const;
