export const ADMIN_NAV_PAGES = {
  overview: true,
  stores: true,
  orders: true,
  alerts: true,
  payouts: true,
  users: true,
  categories: true,
  featured: true,
} as const;

export type AdminNavId = keyof typeof ADMIN_NAV_PAGES;
