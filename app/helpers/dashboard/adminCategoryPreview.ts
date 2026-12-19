import { isCategoryUsed } from "@/app/helpers/dashboard/adminCategoryActions";
import { categoriesInside } from "@/app/helpers/dashboard/adminCategoryTree";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

type CategoryPreview = {
  /** The others of the same place. */
  beside: AdminCategory[];
  /** The main category whose photo stands above the names; null while a new one is being added. */
  mainSlug: string | null;
  /** The edited category is hidden and nothing uses it. */
  isUnseen: boolean;
};

/** A hidden category still reaches shoppers while products use it, so only the unused ones are left out. */
function isSeenByShoppers(category: AdminCategory): boolean {
  return category.is_active || isCategoryUsed(category);
}

export function categoryPreview(
  tree: AdminCategory[],
  edited: AdminCategory | null,
  parentId: string | null,
): CategoryPreview {
  const main = parentId === null ? edited : tree.find((candidate) => candidate.id === parentId);
  return {
    beside: categoriesInside(tree, parentId).filter(
      (category) => category.id !== edited?.id && isSeenByShoppers(category),
    ),
    mainSlug: main?.slug ?? null,
    isUnseen: edited !== null && !isSeenByShoppers(edited),
  };
}
