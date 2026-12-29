import "server-only";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { toVendorStats } from "@/app/helpers/dashboard/vendorStatsMappers";
import { apiVendorStatsAnswerSchema } from "@/app/lib/dashboard/vendorOverviewSchemas";
import type { VendorStatsLoad } from "@/app/lib/dashboard/vendorOverviewTypes";

/*
  "Your store in numbers" (contracts/vendor.md, Stats). The read needs the
  seller, so the page calls requireStoreOwner() before this.
*/
export async function loadVendorStats(): Promise<VendorStatsLoad> {
  const answer = await readPrivateApi("/api/vendor/stats", apiVendorStatsAnswerSchema);
  return answer.kind === "ok" ? { ok: true, stats: toVendorStats(answer.data.data) } : { ok: false };
}
