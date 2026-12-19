import { addressText, adminPageNumber, adminReadScenario, matchingText } from "@/app/helpers/dashboard/adminIndex";
import type { AdminUserListItem, AdminUserStore, UserRole, UserSort } from "@/app/helpers/dashboard/adminUsersView";
import { userHasRole, userRole, userSort } from "@/app/helpers/dashboard/adminUsersView";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminUsers } from "@/app/lib/dashboard/mockData/adminUsers";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminUser } from "@/app/lib/dashboard/adminTypes";
import { mockOrders } from "@/app/lib/global/mockData/orders";

export type AdminUserFilters = AdminAddress & {
  q?: string;
  page?: string | string[];
  role?: string | string[];
  sort?: string | string[];
};

const storeBySlug = new Map(adminStoreRecords.map((store) => [store.slug, store]));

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

function orderCountsByEmail(): Map<string, number> {
  const counts = new Map<string, number>();
  for (const order of mockOrders) {
    const email = order.customer.email.toLowerCase();
    counts.set(email, (counts.get(email) ?? 0) + 1);
  }
  return counts;
}

const orderCounts = orderCountsByEmail();

function toUserListItem(user: AdminUser, scenario: string): AdminUserListItem {
  const visible = visibleAccount(user, scenario);
  return {
    ...visible,
    orders_count: orderCounts.get(user.email.toLowerCase()) ?? 0,
    store: visible.store ? enrichStore(visible.store) : null,
  };
}

function sortUsers(users: AdminUserListItem[], sort: UserSort | null): AdminUserListItem[] {
  const list = [...users];
  if (!sort || sort === "joined-desc") return list;
  if (sort === "joined") return list.sort((first, second) => first.joined_at.localeCompare(second.joined_at));
  const compareNames = (first: AdminUserListItem, second: AdminUserListItem) =>
    first.name.localeCompare(second.name, undefined, { numeric: true });
  return list.sort((first, second) => {
    const names = sort === "name" ? compareNames(first, second) : compareNames(second, first);
    return names !== 0 ? names : second.joined_at.localeCompare(first.joined_at);
  });
}

function userCounts(users: AdminUserListItem[]) {
  return {
    all: users.length,
    shopper: users.filter((user) => userHasRole(user, "shopper")).length,
    owner: users.filter((user) => userHasRole(user, "owner")).length,
    admin: users.filter((user) => userHasRole(user, "admin")).length,
  };
}

export async function getAdminUsers(filters: AdminUserFilters) {
  // SWAP POINT: GET /admin/users?role&q&sort&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const base = scenario === "empty"
    ? []
    : [...adminUsers].sort((first, second) => second.joined_at.localeCompare(first.joined_at));
  const rows = base.map((user) => ({
    hidden: scenario === "demo" && shouldHideAccount(user.email),
    user: toUserListItem(user, scenario),
  }));
  const searching = Boolean(addressText(filters.q)?.trim());
  const searchable = scenario === "demo" && searching ? rows.filter((row) => !row.hidden) : rows;
  const matched = searchable
    .filter((row) => matchingText(`${row.user.name} ${row.user.email}`, filters.q))
    .map((row) => row.user);
  const counts = userCounts(matched);
  const role: UserRole | null = userRole(filters.role);
  const inRole = role ? matched.filter((user) => userHasRole(user, role)) : matched;
  const sorted = sortUsers(inRole, userSort(filters.sort));
  return {
    ...pageOf(sorted, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.users),
    counts,
  };
}

export type AdminUsersAnswer = Awaited<ReturnType<typeof getAdminUsers>>;
