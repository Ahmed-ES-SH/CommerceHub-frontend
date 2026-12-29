import "server-only";
import { toAdminUsersList } from "@/app/helpers/dashboard/adminUserMappers";
import type { AdminUsersAddress } from "@/app/helpers/dashboard/adminUsersAddress";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminUsersLoad } from "@/app/lib/dashboard/adminTypes";
import { apiAdminUserListSchema } from "@/app/lib/dashboard/adminUserSchemas";

/*
  The admin's users (contracts/admin.md, User list). The read needs an admin,
  so the page calls requirePlatformAdmin() before this.
*/

function listQuery({ q, role, sort, page }: AdminUsersAddress): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(ADMIN_PAGE_SIZES.users) });
  if (q) query.set("q", q);
  if (role) query.set("role", role);
  if (sort) query.set("sort", sort);
  return query;
}

/** `address` is what adminUsersAddress() read. A page past the end shows the last one. */
export async function loadAdminUsers(address: AdminUsersAddress): Promise<AdminUsersLoad> {
  const list = await readPrivatePage("/api/admin/users", listQuery(address), apiAdminUserListSchema);
  return list ? { ok: true, list: toAdminUsersList(list) } : { ok: false };
}
