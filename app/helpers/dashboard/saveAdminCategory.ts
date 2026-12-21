import * as z from "zod/mini";
import { adminCategoryProblems } from "@/app/helpers/dashboard/adminCategoryProblems";
import { categoryRefusal } from "@/app/helpers/dashboard/adminCategoryRefusal";
import { findCategory, withAddedCategory, withChangedCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { AdminCategoryAnswer, AdminCategoryDraft } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type CategorySave = {
  draft: AdminCategoryDraft;
  /** Null adds a new category. */
  edited: AdminCategory | null;
};

const savedCategorySchema = z.object({
  data: z.object({
    id: z.number(),
    slug: z.string(),
  }),
});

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

function newCategory(draft: AdminCategoryDraft, id: number, slug: string): AdminCategory {
  return {
    ...draft,
    id: String(id),
    slug,
    is_active: true,
    product_count: 0,
    has_products: false,
    children: [],
  };
}

function numericParentId(draft: AdminCategoryDraft): number | null {
  return draft.parent_id === null ? null : Number(draft.parent_id);
}

async function saveExistingCategory(
  tree: AdminCategory[],
  draft: AdminCategoryDraft,
  category: AdminCategory,
  locale: Locale,
): Promise<AdminCategoryAnswer> {
  const answer = await sendToBff({
    method: "PATCH",
    path: `/bff/admin/categories/${category.id}`,
    body: { name: draft.name, name_ar: draft.name_ar, parent_id: numericParentId(draft) },
    locale,
  });
  if (answer.kind !== "ok") return categoryRefusal(answer);
  return { ok: true, data: withChangedCategory(tree, { ...category, ...draft }) };
}

async function addCategory(
  tree: AdminCategory[],
  draft: AdminCategoryDraft,
  locale: Locale,
): Promise<AdminCategoryAnswer> {
  const slug = freeSlug(draft.name, tree);
  const answer = await sendToBff({
    method: "POST",
    path: "/bff/admin/categories",
    body: { name: draft.name, name_ar: draft.name_ar, slug, parent_id: numericParentId(draft) },
    locale,
  });
  if (answer.kind !== "ok") return categoryRefusal(answer);
  const saved = savedCategorySchema.safeParse(answer.body);
  if (!saved.success) return { ok: false, code: "FAILED" };
  return {
    ok: true,
    data: withAddedCategory(tree, newCategory(draft, saved.data.data.id, saved.data.data.slug)),
  };
}

/*
  A category keeps its slug when its name changes, so shared links keep
  working. The API checks the rules again.
*/
export async function saveAdminCategory(
  tree: AdminCategory[],
  { draft, edited }: CategorySave,
  locale: Locale,
): Promise<AdminCategoryAnswer> {
  const current = edited && findCategory(tree, edited.id);
  if (Object.values(adminCategoryProblems(draft, tree, current)).some(Boolean)) {
    return { ok: false, code: "VALIDATION_FAILED" };
  }
  return edited
    ? saveExistingCategory(tree, draft, current ?? edited, locale)
    : addCategory(tree, draft, locale);
}
