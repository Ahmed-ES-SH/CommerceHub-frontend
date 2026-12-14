import { z } from "zod";
import { adminCategoryProblems } from "@/app/helpers/dashboard/adminCategoryProblems";
import type { AdminCategoryDraft, AdminCategoryField } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/*
  The category form (build notes 14; data-model.md, Category). Every field
  holds the text as it was typed, and an empty `parent_id` is "Nothing, make
  it a main category". The message of an issue is the problem's code: its
  text can hold a name in the other language, which needs its own markup.
*/

const adminCategoryValues = z.object({
  name: z.string(),
  name_ar: z.string(),
  parent_id: z.string(),
});

export type AdminCategoryValues = z.infer<typeof adminCategoryValues>;

const FIELDS: readonly AdminCategoryField[] = ["name", "name_ar", "parent_id"];

export function createAdminCategorySchema(tree: AdminCategory[], edited: AdminCategory | null) {
  return adminCategoryValues.transform((values, context): AdminCategoryDraft => {
    const draft: AdminCategoryDraft = {
      name: values.name.trim(),
      name_ar: values.name_ar.trim(),
      parent_id: values.parent_id || null,
    };
    const problems = adminCategoryProblems(draft, tree, edited);
    for (const field of FIELDS) {
      const problem = problems[field];
      if (problem) context.addIssue({ code: "custom", path: [field], message: problem });
    }
    return draft;
  });
}
