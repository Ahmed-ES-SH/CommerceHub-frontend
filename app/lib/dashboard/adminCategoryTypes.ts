import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

/** What the form sends: both names without spaces around them, and no parent for a main category. */
export type AdminCategoryDraft = Pick<AdminCategory, "name" | "name_ar" | "parent_id">;

export type AdminCategoryField = keyof AdminCategoryDraft;

/** Each problem has its text under "errors" in categories.json. */
export const ADMIN_CATEGORY_PROBLEMS = [
  "noEnglishName",
  "noArabicName",
  "notArabic",
  "tooLong",
  "taken",
  "thirdLevel",
  "hasProducts",
] as const;

export type AdminCategoryProblem = (typeof ADMIN_CATEGORY_PROBLEMS)[number];

/** What the edit dialog offers below its fields. */
export type AdminCategoryAction = "delete" | "hide" | "show";

/** What the edit dialog says after it changed whether sellers can choose the category. */
export type AdminCategoryNotice = "hidden" | "shown";

/** A change answers with the whole tree, because the numbers of the main categories follow it. */
export type AdminCategoryAnswer = ActionResult<
  AdminCategory[],
  "VALIDATION_FAILED" | "CATEGORY_IN_USE" | "DEMO_READ_ONLY" | "FAILED"
>;
