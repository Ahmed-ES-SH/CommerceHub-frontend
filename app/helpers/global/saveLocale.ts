import type { Locale } from "@/app/lib/global/locales";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Saves the shopper's language in the "locale" cookie, which proxy.ts reads
// to send a path without a locale to the right language.
export function saveLocale(locale: Locale): void {
  document.cookie = `locale=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
