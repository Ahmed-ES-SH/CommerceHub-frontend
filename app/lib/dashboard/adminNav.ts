export const ADMIN_NAV_PAGES = {
  overview: false,
  stores: true,
  orders: true,
  alerts: true,
  payouts: true,
  users: true,
  categories: true,
  featured: false,
} as const;

export type AdminNavId = keyof typeof ADMIN_NAV_PAGES;
