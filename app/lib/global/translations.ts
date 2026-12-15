import { defaultLocale, hasLocale, locales, type Locale } from "@/app/lib/global/locales";

/*
  Translation registry (AGENTS.md, Arabic and English).

  Messages live in app/translations/<locale>/<namespace>.json. The glob below
  loads every namespace file at build time, so adding a namespace needs no
  import: create en/<name>.json and ar/<name>.json, then add ONE line to
  `Messages` so TypeScript knows its shape (English is the reference).
  `npm run check:translations` fails when a file has no line here, a key is
  missing from either locale, or a value is empty.
*/
export type Messages = {
  meta: typeof import("@/app/translations/en/meta.json");
  common: typeof import("@/app/translations/en/common.json");
  home: typeof import("@/app/translations/en/home.json");
  directory: typeof import("@/app/translations/en/directory.json");
  storefront: typeof import("@/app/translations/en/storefront.json");
  auth: typeof import("@/app/translations/en/auth.json");
  street: typeof import("@/app/translations/en/street.json");
  search: typeof import("@/app/translations/en/search.json");
  // Shared
  status: typeof import("@/app/translations/en/status.json");
  errorPages: typeof import("@/app/translations/en/errorPages.json");
  // Website
  product: typeof import("@/app/translations/en/product.json");
  cart: typeof import("@/app/translations/en/cart.json");
  checkout: typeof import("@/app/translations/en/checkout.json");
  paymentResult: typeof import("@/app/translations/en/paymentResult.json");
  unsubscribe: typeof import("@/app/translations/en/unsubscribe.json");
  // Auth
  register: typeof import("@/app/translations/en/register.json");
  resetPassword: typeof import("@/app/translations/en/resetPassword.json");
  // Shopper
  myOrders: typeof import("@/app/translations/en/myOrders.json");
  account: typeof import("@/app/translations/en/account.json");
  // Vendor dashboard
  vendorFrame: typeof import("@/app/translations/en/vendorFrame.json");
  vendorOverview: typeof import("@/app/translations/en/vendorOverview.json");
  createStore: typeof import("@/app/translations/en/createStore.json");
  vendorProducts: typeof import("@/app/translations/en/vendorProducts.json");
  productForm: typeof import("@/app/translations/en/productForm.json");
  // Adjust stock, on the products page and in the product form
  stockAdjust: typeof import("@/app/translations/en/stockAdjust.json");
  vendorOrders: typeof import("@/app/translations/en/vendorOrders.json");
  vendorBalance: typeof import("@/app/translations/en/vendorBalance.json");
  storeSettings: typeof import("@/app/translations/en/storeSettings.json");
  landingPage: typeof import("@/app/translations/en/landingPage.json");
  storeTheme: typeof import("@/app/translations/en/storeTheme.json");
  coupons: typeof import("@/app/translations/en/coupons.json");
  // The coupon's own page; the list, the statuses and the totals are in "coupons"
  couponForm: typeof import("@/app/translations/en/couponForm.json");
  subscribers: typeof import("@/app/translations/en/subscribers.json");
  // Admin dashboard
  adminFrame: typeof import("@/app/translations/en/adminFrame.json");
  adminOverview: typeof import("@/app/translations/en/adminOverview.json");
  alerts: typeof import("@/app/translations/en/alerts.json");
  adminStores: typeof import("@/app/translations/en/adminStores.json");
  adminOrders: typeof import("@/app/translations/en/adminOrders.json");
  adminOrderDetails: typeof import("@/app/translations/en/adminOrderDetails.json");
  payouts: typeof import("@/app/translations/en/payouts.json");
  users: typeof import("@/app/translations/en/users.json");
  categories: typeof import("@/app/translations/en/categories.json");
  featured: typeof import("@/app/translations/en/featured.json");
};

export type Namespace = keyof Messages;

const files = import.meta.glob<Record<string, unknown>>("../../translations/*/*.json", {
  eager: true,
  import: "default",
});

function collect(): Record<Locale, Messages> {
  const byLocale = Object.fromEntries(locales.map((locale) => [locale, {}])) as Record<
    Locale,
    Record<string, unknown>
  >;
  for (const [path, value] of Object.entries(files)) {
    const match = path.match(/\/translations\/([^/]+)\/([^/]+)\.json$/);
    if (match && hasLocale(match[1])) byLocale[match[1]][match[2]] = value;
  }
  // The shape is guaranteed by check:translations, not by the glob.
  return byLocale as Record<Locale, Messages>;
}

export const messages = collect();

export function messagesFor(locale: string): Messages {
  return messages[hasLocale(locale) ? locale : defaultLocale];
}
