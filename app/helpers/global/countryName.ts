import type { Locale } from "@/app/lib/global/locales";

/* The country is stored as a two-letter code; the page shows its name in the page's language. */
export function countryName(code: string, locale: Locale): string {
  if (!/^[A-Za-z]{2}$/.test(code)) return code;
  return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
}
