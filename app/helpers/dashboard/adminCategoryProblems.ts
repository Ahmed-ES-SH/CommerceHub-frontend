import { categoriesInside } from "@/app/helpers/dashboard/adminCategoryTree";
import type {
  AdminCategoryDraft,
  AdminCategoryField,
  AdminCategoryProblem,
} from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

const NAME_MAX_LENGTH = 100;
/** A letter, because the Arabic script also has its own digits and marks. */
const ARABIC_LETTER = /(?=\p{L})\p{Script=Arabic}/u;

/** "Garden  Tools" and "garden tools" are the same name to a shopper. */
function comparable(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function sharedProblem(name: string, namesBeside: string[]): AdminCategoryProblem | undefined {
  if (name.length > NAME_MAX_LENGTH) return "tooLong";
  if (namesBeside.some((beside) => comparable(beside) === comparable(name))) return "taken";
}

function arabicNameProblem(name: string, namesBeside: string[]): AdminCategoryProblem | undefined {
  if (!name) return "noArabicName";
  if (!ARABIC_LETTER.test(name)) return "notArabic";
  return sharedProblem(name, namesBeside);
}

/** Two levels at most, and products only in the second one. */
function placeProblem(
  parentId: string | null,
  tree: AdminCategory[],
  edited: AdminCategory | null,
): AdminCategoryProblem | undefined {
  if (parentId === null) {
    const leavesSecondLevel = edited !== null && edited.parent_id !== null;
    return leavesSecondLevel && edited.product_count > 0 ? "hasProducts" : undefined;
  }
  const isInsideMain = tree.some((main) => main.id === parentId && main.id !== edited?.id);
  const hasCategoriesInside = edited !== null && edited.children.length > 0;
  return isInsideMain && !hasCategoriesInside ? undefined : "thirdLevel";
}

/**
  Every rule of the category form (build notes 14, Category form errors), in
  one place for the form and for the sample API. `edited` is null for a new
  category.
*/
export function adminCategoryProblems(
  draft: AdminCategoryDraft,
  tree: AdminCategory[],
  edited: AdminCategory | null,
): Partial<Record<AdminCategoryField, AdminCategoryProblem>> {
  const beside = categoriesInside(tree, draft.parent_id).filter((category) => category.id !== edited?.id);
  return {
    name: draft.name ? sharedProblem(draft.name, beside.map((category) => category.name)) : "noEnglishName",
    name_ar: arabicNameProblem(draft.name_ar, beside.map((category) => category.name_ar)),
    parent_id: placeProblem(draft.parent_id, tree, edited),
  };
}
