import { categoryRefusal } from "@/app/helpers/dashboard/adminCategoryRefusal";
import { withoutCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export async function deleteAdminCategory(
  tree: AdminCategory[],
  category: AdminCategory,
  locale: Locale,
): Promise<AdminCategoryAnswer> {
  const answer = await sendToBff({
    method: "DELETE",
    path: `/bff/admin/categories/${category.id}`,
    locale,
  });
  if (answer.kind !== "ok") return categoryRefusal(answer);
  return { ok: true, data: withoutCategory(tree, category.id) };
}
