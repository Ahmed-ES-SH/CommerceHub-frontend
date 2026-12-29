import { toAdminStoreSummary } from "@/app/helpers/dashboard/adminOrderMappers";
import type { ApiAdminUser, ApiAdminUserList } from "@/app/lib/dashboard/adminUserSchemas";
import type { AdminUserRow, AdminUsersList } from "@/app/lib/dashboard/adminTypes";

/* How the admin's user list maps onto adminTypes.ts. */

function toUserRow(record: ApiAdminUser): AdminUserRow {
  return { ...record, id: String(record.id), store: record.store && toAdminStoreSummary(record.store) };
}

export function toAdminUsersList({ data, meta }: ApiAdminUserList): AdminUsersList {
  const { counts, hides_people, ...page } = meta;
  return { data: data.map(toUserRow), meta: page, counts, hides_people };
}
