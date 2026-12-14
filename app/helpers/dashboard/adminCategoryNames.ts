import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/** The field that holds the name in a language. */
export function categoryNameField(language: Locale): "name" | "name_ar" {
  return language === "ar" ? "name_ar" : "name";
}

export function categoryName(category: Pick<AdminCategory, "name" | "name_ar">, language: Locale): string {
  return category[categoryNameField(language)];
}

/** Both languages, the page's own first: its names lead on the page. */
export function categoryLanguages(locale: Locale): readonly [own: Locale, other: Locale] {
  return locale === "ar" ? ["ar", "en"] : ["en", "ar"];
}
