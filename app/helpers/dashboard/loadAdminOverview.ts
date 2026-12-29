import "server-only";
import { cache } from "react";
import { toAdminAlertsList } from "@/app/helpers/dashboard/adminAlertMappers";
import { toPlatformStats } from "@/app/helpers/dashboard/platformStatsMappers";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { apiAdminAlertListSchema } from "@/app/lib/dashboard/adminAlertSchemas";
import type { AdminOverviewAlertsLoad, PlatformStatsLoad } from "@/app/lib/dashboard/adminOverviewTypes";
import { apiPlatformStatsAnswerSchema } from "@/app/lib/dashboard/platformStatsSchemas";

/*
  The admin's Overview but the stores waiting for review (getAdminStores.ts).
  The reads need an admin, so the page calls requirePlatformAdmin() before them.
*/

const ALERTS_SHOWN = 3;

/** The number of open alerts, and the first ones: the most urgent, then in the list's order. */
export async function loadAdminOverviewAlerts(): Promise<AdminOverviewAlertsLoad> {
  const answer = await readPrivateApi(
    `/api/admin/alerts?state=open&per_page=${ALERTS_SHOWN}`,
    apiAdminAlertListSchema,
  );
  if (answer.kind !== "ok") return { ok: false };

  const { data, counts, most_urgent } = toAdminAlertsList(answer.data);
  const ordered = most_urgent ? [most_urgent, ...data] : data;
  return { ok: true, open_count: counts.open, alerts: ordered.slice(0, ALERTS_SHOWN) };
}

/** Sales and Top stores both call this; cache() makes it one request for each page view. */
export const loadPlatformStats = cache(async (): Promise<PlatformStatsLoad> => {
  const answer = await readPrivateApi("/api/admin/stats", apiPlatformStatsAnswerSchema);
  return answer.kind === "ok" ? { ok: true, stats: toPlatformStats(answer.data.data) } : { ok: false };
});
