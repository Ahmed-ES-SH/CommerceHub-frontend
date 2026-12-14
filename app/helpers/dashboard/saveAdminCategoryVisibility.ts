import { withChangedCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/* SWAP POINT: PATCH /admin/categories/{id} with is_active, then the page reads the tree again. */
export async function saveAdminCategoryVisibility(
  tree: AdminCategory[],
  category: AdminCategory,
  scenario: string,
): Promise<AdminCategoryAnswer> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (scenario === "demo") return { ok: false, code: "DEMO_READ_ONLY" };
  if (scenario === "save-failed") return { ok: false, code: "FAILED" };
  return { ok: true, data: withChangedCategory(tree, category) };
}
