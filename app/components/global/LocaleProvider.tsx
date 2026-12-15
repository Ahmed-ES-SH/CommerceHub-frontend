"use client";

import type { ReactNode } from "react";
import { LocaleContext } from "@/app/hooks/global/useLocale";
import type { Locale } from "@/app/lib/global/locales";

// Gives client components the page's locale. Read it with useLocale().
export default function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
