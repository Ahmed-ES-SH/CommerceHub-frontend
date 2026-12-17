import { addressText, adminPageNumber, adminReadScenario, matchingText } from "@/app/helpers/dashboard/adminIndex";
import {
  personInitials,
  type AdminStoreOwnerItem,
  type AdminUserListItem,
  type AdminUserStore,
} from "@/app/helpers/dashboard/adminUsersView";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminUsers } from "@/app/lib/dashboard/mockData/adminUsers";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminUser } from "@/app/lib/dashboard/adminTypes";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";

export type AdminUserFilters = AdminAddress & { q?: string; page?: string | string[] };

const MAX_RECENT_OWNERS = 12;
const storeBySlug = new Map(adminStoreRecords.map((store) => [store.slug, store]));

type StoreOwnerUser = AdminUser & { store: NonNullable<AdminUser["store"]> };

function hasStore(user: AdminUser): user is StoreOwnerUser {
  return user.store !== null;
}

function visibleAccount(user: AdminUser, scenario: string): AdminUser {
  return scenario === "demo" && shouldHideAccount(user.email) ? { ...user, ...hiddenPerson } : user;
}

function enrichStore(store: NonNullable<AdminUser["store"]>): AdminUserStore {
  const record = storeBySlug.get(store.slug);
  if (!record) throw new Error(`Unknown admin user store: ${store.slug}`);
  return {
    id: store.id,
    slug: store.slug,
    name: store.name,
    ...adminStorePicture(record),
  };
}

function toUserListItem(user: AdminUser, scenario: string): AdminUserListItem {
  // Mask personal details before computing initials so hidden names never leak real initials.
  const visible = visibleAccount(user, scenario);
  return {
    ...visible,
    initials: personInitials(visible.name),
    store: visible.store ? enrichStore(visible.store) : null,
  };
}

function userCounts(users: AdminUser[]) {
  return {
    people: users.length,
    store_owners: new Set(users.filter(hasStore).map((user) => user.store.slug)).size,
    admins: users.filter((user) => user.is_platform_admin).length,
  };
}

function recentStoreOwners(users: AdminUser[], scenario: string): { total: number; data: AdminStoreOwnerItem[] } {
  const owners = users.filter(hasStore);
  const recent = owners.slice(0, MAX_RECENT_OWNERS).map((owner) => {
    const visible = visibleAccount(owner, scenario);
    return {
      id: visible.id,
      owner_name: visible.name,
      store: enrichStore(owner.store),
    };
  });
  return { total: owners.length, data: recent };
}

export async function getAdminUsers(filters: AdminUserFilters) {
  // SWAP POINT: GET /admin/users?q&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const allUsers = scenario === "empty" ? [] : [...adminUsers].sort((first, second) => second.joined_at.localeCompare(first.joined_at));
  const searchUsers = scenario === "demo" && addressText(filters.q)?.trim()
    ? allUsers.filter((user) => !shouldHideAccount(user.email))
    : allUsers;
  const matched = searchUsers.filter((user) => matchingText(`${user.name} ${user.email}`, filters.q));
  const visible = matched.map((user) => toUserListItem(user, scenario));
  return {
    ...pageOf(visible, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.users),
    counts: userCounts(allUsers),
    owners: recentStoreOwners(allUsers, scenario),
  };
}

export type AdminUsersAnswer = Awaited<ReturnType<typeof getAdminUsers>>;
