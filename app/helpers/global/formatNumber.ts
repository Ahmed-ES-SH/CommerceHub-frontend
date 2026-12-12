import type { Locale } from "@/app/lib/global/locales";

// Counts and quantities always use Western digits in both languages
// (DESIGN.md, Numbers, prices and mixed text).
export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, { numberingSystem: "latn" }).format(value);
}
