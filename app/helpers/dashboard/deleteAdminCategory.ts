import { isCategoryUsed } from "@/app/helpers/dashboard/adminCategoryActions";
import { withoutCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/* SWAP POINT: DELETE /admin/categories/{id}; the API refuses a category that is used. Then the page reads the tree again. */
export async function deleteAdminCategory(
  tree: AdminCategory[],
  category: AdminCategory,
  scenario: string,
): Promise<AdminCategoryAnswer> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (scenario === "demo") return { ok: false, code: "DEMO_READ_ONLY" };
  if (isCategoryUsed(category)) return { ok: false, code: "CATEGORY_IN_USE" };
  if (scenario === "save-failed") return { ok: false, code: "FAILED" };
  return { ok: true, data: withoutCategory(tree, category.id) };
}
