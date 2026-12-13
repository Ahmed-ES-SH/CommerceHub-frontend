import type { Locale } from "@/app/lib/global/locales";

/*
  Website addresses. Every URL carries its locale (DESIGN.md, Arabic and
  Right-to-Left). Pages behind these routes are built separately; a link may
  404 until its page lands.
*/
export const routes = {
  home: (locale: Locale) => `/${locale}`,
  stores: (locale: Locale) => `/${locale}/stores`,
  store: (locale: Locale, storeSlug: string) => `/${locale}/s/${storeSlug}`,
  product: (locale: Locale, storeSlug: string, productSlug: string) =>
    `/${locale}/s/${storeSlug}/products/${productSlug}`,
  /** GET search: `?q=` is the source of truth; page 1 stays out of the URL. */
  search: (locale: Locale, query = "", page = 1) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (page > 1) params.set("page", String(page));
    const search = params.toString();
    return search ? `/${locale}/search?${search}` : `/${locale}/search`;
  },
  cart: (locale: Locale) => `/${locale}/cart`,
  /** PRD 5.1: checkout handles one store's bag. */
  checkout: (locale: Locale, storeSlug: string) => `/${locale}/checkout/${storeSlug}`,
  login: (locale: Locale) => `/${locale}/login`,
  register: (locale: Locale) => `/${locale}/register`,
  /** "How it's built" in the footer; no page or owner yet (open question). */
  about: (locale: Locale) => `/${locale}/about`,
};
