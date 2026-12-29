import "server-only";
import { toAdminAlertRow, toAdminAlertsList } from "@/app/helpers/dashboard/adminAlertMappers";
import type { AdminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { readPrivateApi, readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { apiAdminAlertListSchema } from "@/app/lib/dashboard/adminAlertSchemas";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAlertsLoad } from "@/app/lib/dashboard/adminTypes";

/*
  The admin's alerts (contracts/admin.md, Alert list). The reads need an admin,
  so the page calls requirePlatformAdmin() before this.
*/

const RESOLVED_PREVIEW = 3;

function listQuery({ state, type, store, page }: AdminAlertsAddress): URLSearchParams {
  const query = new URLSearchParams({ state, page: String(page), per_page: String(ADMIN_PAGE_SIZES.alerts) });
  if (type) query.set("type", type);
  if (store) query.set("store", store);
  return query;
}

/**
 * `address` is what adminAlertsAddress() read. A page past the end shows the last
 * one. A failed preview of the resolved alerts doesn't fail the list.
 */
export async function loadAdminAlerts(address: AdminAlertsAddress): Promise<AdminAlertsLoad> {
  const [list, resolved] = await Promise.all([
    readPrivatePage("/api/admin/alerts", listQuery(address), apiAdminAlertListSchema),
    address.state === "open"
      ? readPrivateApi(`/api/admin/alerts?state=resolved&per_page=${RESOLVED_PREVIEW}`, apiAdminAlertListSchema)
      : null,
  ]);
  if (!list) return { ok: false };
  return {
    ok: true,
    list: toAdminAlertsList(list),
    resolved_recently: resolved?.kind === "ok" ? resolved.data.data.map(toAdminAlertRow) : null,
  };
}
