import "server-only";
import { categoryName } from "@/app/helpers/website/categoryName";
import { getCategories } from "@/app/helpers/website/getCategories";
import type { Locale } from "@/app/lib/global/locales";

export type ProductCategoryOption = {
  id: string;
  slug: string;
  /** The child's own name, in the page's language. */
  name: string;
  /** The parent's name, in the page's language. */
  parent: string;
};

export type SellerCategoryOptionsResult =
  | { ok: true; categories: ProductCategoryOption[] }
  | { ok: false };

/**
 * The categories a product may sit in: the platform's second level, each with
 * its parent's name. No category at all means the tree couldn't be read.
 */
export async function getSellerCategoryOptions(locale: Locale): Promise<SellerCategoryOptionsResult> {
  const tree = (await getCategories()) ?? [];
  const categories = tree.flatMap((parent) => {
    const parentName = categoryName(locale, parent);
    return parent.children.map((child) => ({
      id: child.id,
      slug: child.slug,
      name: categoryName(locale, child),
      parent: parentName,
    }));
  });
  return categories.length ? { ok: true, categories } : { ok: false };
}
