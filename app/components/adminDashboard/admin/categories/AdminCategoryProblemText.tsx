import AdminCategoryName from "@/app/components/adminDashboard/admin/categories/AdminCategoryName";
import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategoryField, AdminCategoryProblem } from "@/app/lib/dashboard/adminCategoryTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The text beside a field. A name that is taken is repeated in the language of its field. */
export default function AdminCategoryProblemText({
  locale,
  panel,
  field,
  problem,
}: {
  locale: Locale;
  panel: AdminCategoryFormState;
  field: AdminCategoryField;
  problem: AdminCategoryProblem;
}) {
  const t = useTranslation("categories.errors");
  const { tree, edited, values } = panel;

  if (problem === "taken") {
    const parent = tree.find((main) => main.id === values.parent_id);
    const typed = { name: values.name.trim(), name_ar: values.name_ar.trim() };
    const name = <AdminCategoryName category={typed} language={field === "name_ar" ? "ar" : "en"} />;
    return parent
      ? richMessage(t.taken, { parent: <AdminCategoryName category={parent} language={locale} />, name })
      : richMessage(t.takenMain, { name });
  }
  if (problem === "hasProducts") {
    if (!edited) return null;
    const name = isolate(categoryName(edited, locale));
    if (edited.product_count === 0) return richMessage(t.hasUnlistedProducts, { name });
    return formatPlural(t.hasProducts, edited.product_count, locale, { name });
  }
  return t[problem];
}
