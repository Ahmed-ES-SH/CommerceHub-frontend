import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import { routes } from "@/app/lib/global/routes";
import type { AdminUser } from "@/app/lib/dashboard/adminTypes";

export type AdminUserStore = {
  id: string;
  slug: string;
  name: string;
  initials: string;
  theme: StoreTheme;
};

export type AdminUserListItem = Omit<AdminUser, "store"> & {
  initials: string;
  store: AdminUserStore | null;
};

export type AdminStoreOwnerItem = {
  id: string;
  owner_name: string;
  store: AdminUserStore;
};

/** Derives up to two uppercase initials from a visible person's name. */
export function personInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Builds a Users directory URL while keeping the active ?mock= scenario. */
export function usersHref(
  locale: Locale,
  filters: { q?: string; page?: number },
  scenario: string,
): string {
  const path = routes.admin.users(locale, {
    q: filters.q,
    page: filters.page,
  });
  return withScenario(path, scenario);
}
