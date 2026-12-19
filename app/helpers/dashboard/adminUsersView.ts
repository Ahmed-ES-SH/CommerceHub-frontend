import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { AdminStore, AdminStorePicture, AdminUser } from "@/app/lib/dashboard/adminTypes";

export type AdminUserStore = Pick<AdminStore, "id" | "slug" | "name"> & AdminStorePicture;

export type AdminUserListItem = Omit<AdminUser, "store"> & {
  orders_count: number;
  store: AdminUserStore | null;
};

const userRoles = ["shopper", "owner", "admin"] as const;
export type UserRole = (typeof userRoles)[number];

const userSorts = ["name", "name-desc", "joined", "joined-desc"] as const;
export type UserSort = (typeof userSorts)[number];
export type UserSortKey = "name" | "joined";

/** A role the address does not name is no role filter. */
export function userRole(value: string | string[] | undefined): UserRole | null {
  const text = Array.isArray(value) ? value[0] : value;
  return filterValue(text, userRoles);
}

/** A sort the address does not name is the default order, newest first. */
export function userSort(value: string | string[] | undefined): UserSort | null {
  const text = Array.isArray(value) ? value[0] : value;
  return filterValue(text, userSorts);
}

export function userSortDirection(sort: UserSort | null, key: UserSortKey): "asc" | "desc" | "none" {
  if (sort === key) return "asc";
  if (sort === `${key}-desc`) return "desc";
  if (!sort && key === "joined") return "desc";
  return "none";
}

/** The first press orders ascending, the next descending. */
export function nextUserSort(sort: UserSort | null, key: UserSortKey): UserSort {
  return userSortDirection(sort, key) === "asc" ? `${key}-desc` : key;
}

export function userHasRole(user: AdminUser, role: UserRole): boolean {
  if (role === "shopper") return !user.store && !user.is_platform_admin;
  if (role === "owner") return user.store !== null;
  return user.is_platform_admin;
}

/** Builds a Users directory URL while keeping the active role, sort and ?mock= scenario. */
export function usersHref(
  locale: Locale,
  filters: { role?: UserRole | null; q?: string; sort?: UserSort | null; page?: number },
  scenario: string,
): string {
  const path = routes.admin.users(locale, {
    role: filters.role ?? undefined,
    q: filters.q,
    sort: filters.sort ?? undefined,
    page: filters.page,
  });
  return withScenario(path, scenario);
}
