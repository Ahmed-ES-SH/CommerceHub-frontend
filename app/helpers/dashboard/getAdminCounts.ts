import "server-only";
import { cache } from "react";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { apiAdminAlertCountSchema } from "@/app/lib/dashboard/adminAlertSchemas";

/*
  The number of open alerts, for the admin's menu. It is drawn in more than one
  place, so cache() asks once for each request. The read needs an admin, so the
  caller has called requirePlatformAdmin(). Null when the number can't be read.
*/
export const getAdminCounts = cache(async (): Promise<number | null> => {
  const answer = await readPrivateApi("/api/admin/alerts/count", apiAdminAlertCountSchema);
  return answer.kind === "ok" ? answer.data.data.open : null;
});
