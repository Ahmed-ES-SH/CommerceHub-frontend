import { toAdminStoreSummary } from "@/app/helpers/dashboard/adminOrderMappers";
import type { PlatformStats } from "@/app/lib/dashboard/adminOverviewTypes";
import type { ApiPlatformStats } from "@/app/lib/dashboard/platformStatsSchemas";

/* How the platform's numbers map onto adminOverviewTypes.ts. */

export function toPlatformStats({ top_stores, ...sales }: ApiPlatformStats): PlatformStats {
  return {
    sales,
    top_stores: top_stores.map(({ store, ...figures }) => ({ ...toAdminStoreSummary(store), ...figures })),
  };
}
