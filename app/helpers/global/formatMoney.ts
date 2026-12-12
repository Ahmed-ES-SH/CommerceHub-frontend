import type { Locale } from "@/app/lib/global/locales";

// Prices are USD in both languages, always with Western digits
// (DESIGN.md, Arabic and Right-to-Left: Numbers, prices and mixed text).
export function formatMoney(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    numberingSystem: "latn",
  }).format(cents / 100);
}
