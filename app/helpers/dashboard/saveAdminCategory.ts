import { adminCategoryProblems } from "@/app/helpers/dashboard/adminCategoryProblems";
import { findCategory, withAddedCategory, withChangedCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import type { AdminCategoryAnswer, AdminCategoryDraft } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

type CategorySave = {
  draft: AdminCategoryDraft;
  /** Null adds a new category. */
  edited: AdminCategory | null;
};

/** The web address, made from the English name. An English name without Latin letters gets "category". */
function slugFrom(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "category";
}

/** The same name can stand in two places, but an address belongs to one category. */
function freeSlug(name: string, tree: AdminCategory[]): string {
  const taken = new Set(tree.flatMap((main) => [main, ...main.children]).map((category) => category.slug));
  const wanted = slugFrom(name);
  let slug = wanted;
  for (let number = 2; taken.has(slug); number += 1) slug = `${wanted}-${number}`;
  return slug;
}

function newCategory(draft: AdminCategoryDraft, tree: AdminCategory[]): AdminCategory {
  const slug = freeSlug(draft.name, tree);
  return { ...draft, id: `new-${slug}`, slug, is_active: true, product_count: 0, children: [] };
}

/*
  SWAP POINT: POST /admin/categories, or PATCH /admin/categories/{id} for a
  category that exists, with both names, the parent and, for a new one, the
  slug. A category keeps its slug when its name changes, so shared links keep
  working. The API checks the rules again; then the page reads
  GET /admin/categories again, and the sample sends the tree along.
*/
export async function saveAdminCategory(
  tree: AdminCategory[],
  { draft, edited }: CategorySave,
  scenario: string,
): Promise<AdminCategoryAnswer> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (scenario === "demo") return { ok: false, code: "DEMO_READ_ONLY" };
  const current = edited && findCategory(tree, edited.id);
  if (Object.values(adminCategoryProblems(draft, tree, current)).some(Boolean)) {
    return { ok: false, code: "VALIDATION_FAILED" };
  }
  if (scenario === "save-failed") return { ok: false, code: "FAILED" };
  return {
    ok: true,
    data: current
      ? withChangedCategory(tree, { ...current, ...draft })
      : withAddedCategory(tree, newCategory(draft, tree)),
  };
}
