"use client";

import { useParams } from "next/navigation";
import { defaultLocale, hasLocale, type Locale } from "@/app/lib/global/locales";

// The page's locale from the [locale] route segment. A route outside it (or
// an unknown value) falls back to the default instead of trusting the URL.
export function useLocale(): Locale {
  const { locale } = useParams<{ locale?: string }>();
  return locale && hasLocale(locale) ? locale : defaultLocale;
}
