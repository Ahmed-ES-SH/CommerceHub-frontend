import { filterValue } from "@/app/helpers/dashboard/filterValue";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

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

/** The address of a role, search, sort or page. A new role, search or sort is page 1. */
export function usersHref(
  locale: Locale,
  filters: { role?: UserRole | null; q?: string; sort?: UserSort | null; page?: number },
): string {
  return routes.admin.users(locale, {
    role: filters.role ?? undefined,
    q: filters.q,
    sort: filters.sort ?? undefined,
    page: filters.page,
  });
}
