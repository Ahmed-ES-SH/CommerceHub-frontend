import type { Locale } from "@/app/lib/global/locales";

/**
 * A category's name in the page's language, as the API names it. A missing or
 * blank Arabic name falls back to the English one.
 */
export function localizedCategoryName(
  locale: Locale,
  category: { name: string; name_ar?: string },
): string {
  return (locale === "ar" && category.name_ar?.trim()) || category.name;
}
