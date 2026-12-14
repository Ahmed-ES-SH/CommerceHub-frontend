import { addressText, adminPageNumber, adminReadScenario, matchingText } from "@/app/helpers/dashboard/adminIndex";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminUsers } from "@/app/lib/dashboard/mockData/adminUsers";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminUser } from "@/app/lib/dashboard/adminTypes";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";

export type AdminUserFilters = AdminAddress & { q?: string; page?: string | string[] };

function demoSafeUser(user: AdminUser): AdminUser {
  return shouldHideAccount(user.email) ? { ...user, ...hiddenPerson } : user;
}

function userCounts(users: AdminUser[]) {
  return {
    people: users.length,
    store_owners: new Set(users.flatMap((user) => user.store ? [user.store.slug] : [])).size,
    admins: users.filter((user) => user.is_platform_admin).length,
    stores: adminStoreRecords.filter((store) => users.some((user) => user.store?.slug === store.slug)).length,
  };
}

export async function getAdminUsers(filters: AdminUserFilters) {
  // SWAP POINT: GET /admin/users?q&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const allUsers = scenario === "empty" ? [] : [...adminUsers].sort((first, second) => second.joined_at.localeCompare(first.joined_at));
  const searchUsers = scenario === "demo" && addressText(filters.q)?.trim()
    ? allUsers.filter((user) => user.is_demo)
    : allUsers;
  const matched = searchUsers.filter((user) => matchingText(`${user.name} ${user.email}`, filters.q));
  const visible = scenario === "demo" ? matched.map(demoSafeUser) : matched;
  return {
    ...pageOf(visible, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.users),
    counts: userCounts(allUsers),
  };
}
