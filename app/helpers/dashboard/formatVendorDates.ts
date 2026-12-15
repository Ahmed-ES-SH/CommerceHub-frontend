import type { Locale } from "@/app/lib/global/locales";

/*
  The dates of the seller dashboard (build notes 09): the vendor's time zone,
  and Western digits in both languages (DESIGN.md, Numbers, prices and mixed
  text).
*/

/** The day of a date, as the lists show it: "Dec 16". */
export function formatVendorDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(iso));
}

/** The day of a date with its weekday, as the title of the Overview shows it. */
export function formatVendorDay(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "short",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(iso));
}

/** The day of a date with its year, where a date stands on its own: "Dec 16, 2026". */
export function formatVendorFullDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(iso));
}
