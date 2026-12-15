import { locales, type Locale } from "@/app/lib/global/locales";

// A path already carries a locale when it starts with one of the supported
// prefixes and a path separator follows. "/english" is not a locale.
export const localePrefix = new RegExp(`^/(?:${locales.join("|")})(?=[/?#]|$)`);

/**
 * Puts the current locale before an internal path, because every address in
 * the app carries it (DESIGN.md, Arabic and Right-to-Left). A path that
 * already starts with a supported locale is left as written.
 */
export function localizeHref(locale: Locale, href: string): string {
  if (localePrefix.test(href)) return href;
  return `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
}
