import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { categories } from "@/app/lib/global/mockData/categories";

/*
  The categories a product may sit in: the visible second level, written the
  way the page's language names both levels ("Food and drink > Teaware").
*/

export type ProductCategoryOption = {
  id: string;
  slug: string;
  /** The child's own name. */
  name: string;
  /** The parent and the child, in the page's language. */
  path: string;
};

export function getProductCategoryOptions(locale: Locale): ProductCategoryOption[] {
  const childNames: Record<string, string> = getTranslations(locale, "storefront").categories;
  const parentNames: Record<string, string> = getTranslations(locale, "productForm").categoryParents;
  return categories.flatMap((parent) =>
    parent.children.map((child) => {
      const name = childNames[child.slug] ?? child.name;
      const parentName = parentNames[parent.slug] ?? parent.name;
      return { id: child.id, slug: child.slug, name, path: `${parentName} > ${name}` };
    }),
  );
}
