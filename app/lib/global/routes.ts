import type { Locale } from "@/app/lib/global/locales";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  Every address in the app (specs/001-remaining-screens/contracts/routes.md).
  Every URL carries its locale (DESIGN.md, Arabic and Right-to-Left).

  Addresses are listed before their pages exist (an exception to YAGNI), so
  that pages built at the same time never edit this file. Link to one only
  when its page has landed. Revisit in task T071: remove what is still unused.
*/

type Query = Record<string, string | number | undefined>;

/** Adds the set values to a path. Empty values and page 1 stay out of the URL. */
function withQuery(path: string, query: Query): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "" || (key === "page" && Number(value) <= 1)) continue;
    params.set(key, String(value));
  }
  const search = params.toString();
  return search ? `${path}?${search}` : path;
}

type OrderFilters = { status?: string; payment?: string; delivery?: string; page?: number };

const vendorRoutes = {
  overview: (locale: Locale) => `/${locale}/vendor`,
  createStore: (locale: Locale) => `/${locale}/vendor/create-store`,
  products: (locale: Locale, filters: { status?: string; q?: string; page?: number } = {}) =>
    withQuery(`/${locale}/vendor/products`, filters),
  newProduct: (locale: Locale) => `/${locale}/vendor/products/new`,
  product: (locale: Locale, productId: string) => `/${locale}/vendor/products/${productId}`,
  orders: (locale: Locale, filters: OrderFilters = {}) =>
    withQuery(`/${locale}/vendor/orders`, filters),
  order: (locale: Locale, orderNumber: string) => `/${locale}/vendor/orders/${orderNumber}`,
  balance: (locale: Locale, filters: { type?: string; page?: number } = {}) =>
    withQuery(`/${locale}/vendor/balance`, filters),
  settings: (locale: Locale) => `/${locale}/vendor/settings`,
  /** `section` opens that section; `add` opens one of that type, added if the draft has none. */
  landingPage: (locale: Locale, open: { section?: string; add?: StoreSectionType } = {}) =>
    withQuery(`/${locale}/vendor/landing-page`, open),
  theme: (locale: Locale) => `/${locale}/vendor/theme`,
  coupons: (locale: Locale, page?: number) => withQuery(`/${locale}/vendor/coupons`, { page }),
  newCoupon: (locale: Locale) => `/${locale}/vendor/coupons/new`,
  coupon: (locale: Locale, couponId: string) => `/${locale}/vendor/coupons/${couponId}`,
  subscribers: (locale: Locale, page?: number) =>
    withQuery(`/${locale}/vendor/subscribers`, { page }),
};

const adminRoutes = {
  overview: (locale: Locale) => `/${locale}/admin`,
  /** `state` is open (the default) or resolved. */
  alerts: (locale: Locale, filters: { state?: string; page?: number } = {}) =>
    withQuery(`/${locale}/admin/alerts`, filters),
  stores: (locale: Locale, filters: { status?: string; q?: string; page?: number } = {}) =>
    withQuery(`/${locale}/admin/stores`, filters),
  store: (locale: Locale, storeId: string) => `/${locale}/admin/stores/${storeId}`,
  orders: (locale: Locale, filters: OrderFilters & { store?: string } = {}) =>
    withQuery(`/${locale}/admin/orders`, filters),
  order: (locale: Locale, orderNumber: string) => `/${locale}/admin/orders/${orderNumber}`,
  payouts: (locale: Locale, filters: { store?: string; page?: number } = {}) =>
    withQuery(`/${locale}/admin/payouts`, filters),
  users: (locale: Locale, filters: { q?: string; page?: number } = {}) =>
    withQuery(`/${locale}/admin/users`, filters),
  categories: (locale: Locale) => `/${locale}/admin/categories`,
  featured: (locale: Locale, q?: string) => withQuery(`/${locale}/admin/featured`, { q }),
};

export const routes = {
  // Website
  home: (locale: Locale) => `/${locale}`,
  stores: (locale: Locale) => `/${locale}/stores`,
  /** `category` filters the store's product grid. */
  store: (locale: Locale, storeSlug: string, category?: string) =>
    withQuery(`/${locale}/s/${storeSlug}`, { category }),
  product: (locale: Locale, storeSlug: string, productSlug: string) =>
    `/${locale}/s/${storeSlug}/products/${productSlug}`,
  /** GET search: `?q=` is the source of truth; page 1 stays out of the URL. */
  search: (locale: Locale, query = "", page = 1) =>
    withQuery(`/${locale}/search`, { q: query, page }),
  cart: (locale: Locale) => `/${locale}/cart`,
  /** PRD 5.1: checkout handles one store's bag. */
  checkout: (locale: Locale, storeSlug: string) => `/${locale}/checkout/${storeSlug}`,
  /**
   * The address Stripe sends the shopper back to when the payment goes
   * through.
   */
  paymentResult: (locale: Locale, storeSlug: string, orderNumber: string) =>
    withQuery(`/${locale}/checkout/${storeSlug}/return`, { order: orderNumber }),
  /**
   * The address Stripe sends the shopper back to when they leave the payment
   * page without paying: it carries canceled=1.
   */
  paymentResultCanceled: (locale: Locale, storeSlug: string, orderNumber: string) =>
    withQuery(`/${locale}/checkout/${storeSlug}/return`, { order: orderNumber, canceled: "1" }),

  // Auth
  /** `next` is where the shopper lands after signing in (signInDestination checks it). */
  login: (locale: Locale, next?: string) => withQuery(`/${locale}/login`, { next }),
  register: (locale: Locale) => `/${locale}/register`,
  forgotPassword: (locale: Locale) => `/${locale}/forgot-password`,
  resetPassword: (locale: Locale) => `/${locale}/reset-password`,
  verifyEmail: (locale: Locale) => `/${locale}/verify-email`,

  // Shopper
  myOrders: (locale: Locale, page?: number) => withQuery(`/${locale}/orders`, { page }),
  myOrder: (locale: Locale, orderNumber: string) => `/${locale}/orders/${orderNumber}`,
  account: (locale: Locale) => `/${locale}/account`,

  vendor: vendorRoutes,
  admin: adminRoutes,

  /** "How it's built" in the footer. It has no page yet (DECISIONS.md). */
  about: (locale: Locale) => `/${locale}/about`,
};
