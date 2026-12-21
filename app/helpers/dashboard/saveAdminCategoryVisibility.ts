import { categoryRefusal } from "@/app/helpers/dashboard/adminCategoryRefusal";
import { withChangedCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export async function saveAdminCategoryVisibility(
  tree: AdminCategory[],
  category: AdminCategory,
  locale: Locale,
): Promise<AdminCategoryAnswer> {
  const answer = await sendToBff({
    method: "PATCH",
    path: `/bff/admin/categories/${category.id}`,
    body: { is_active: category.is_active },
    locale,
  });
  if (answer.kind !== "ok") return categoryRefusal(answer);
  return { ok: true, data: withChangedCategory(tree, category) };
}
