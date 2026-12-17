import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { categories } from "@/app/lib/global/mockData/categories";

/*
  The categories a product may sit in: the visible second level, each with
  the name of its parent so the form can group them.
*/

export type ProductCategoryOption = {
  id: string;
  slug: string;
  /** The child's own name. */
  name: string;
  /** The parent's name, in the page's language. */
  parent: string;
};

export function getProductCategoryOptions(locale: Locale): ProductCategoryOption[] {
  const childNames: Record<string, string> = getTranslations(locale, "storefront").categories;
  const parentNames: Record<string, string> = getTranslations(locale, "productForm").categoryParents;
  return categories.flatMap((parent) => {
    const parentName = parentNames[parent.slug] ?? parent.name;
    return parent.children.map((child) => {
      const name = childNames[child.slug] ?? child.name;
      return { id: child.id, slug: child.slug, name, parent: parentName };
    });
  });
}
