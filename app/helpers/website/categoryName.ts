import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/**
 * A top-level category's name in the page's language. A category the
 * translations don't know yet (admins can add them) keeps its own label.
 */
export function categoryName(locale: Locale, category: CategoryRef): string {
  const names: Record<string, string> = getTranslations(locale, "common").storeCategories;
  return names[category.slug] ?? category.name;
}
