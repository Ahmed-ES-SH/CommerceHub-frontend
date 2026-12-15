"use client";

import { createContext, useContext } from "react";
import { defaultLocale, type Locale } from "@/app/lib/global/locales";

/** The page's locale. The root layout fills it through <LocaleProvider>. */
export const LocaleContext = createContext<Locale>(defaultLocale);

/*
  The page's locale, as the root layout checked it. It does not come from
  useParams(): that hook waits for every param of the route, so on a page such
  as /vendor/products/[productId] it would stop the build from preparing the
  frame around the page.
*/
export function useLocale(): Locale {
  return useContext(LocaleContext);
}
