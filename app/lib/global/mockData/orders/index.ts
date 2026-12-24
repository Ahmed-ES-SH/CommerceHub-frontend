import { copperKettleRecentOrders } from "@/app/lib/global/mockData/orders/copperKettle";
import { copperKettleArchiveOrders } from "@/app/lib/global/mockData/orders/copperKettleArchive";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders/define";
import { marketplaceRecentOrders } from "@/app/lib/global/mockData/orders/marketplace";
import { marketplaceArchiveOrders } from "@/app/lib/global/mockData/orders/marketplaceArchive";

/*
  Single source of sample orders, newest first. Only data helpers and sample
  data import this file; components get what a helper makes of them.
*/
export type { MockOrderRecord } from "@/app/lib/global/mockData/orders/define";

export const mockOrders: readonly MockOrderRecord[] = [
  ...copperKettleRecentOrders,
  ...copperKettleArchiveOrders,
  ...marketplaceRecentOrders,
  ...marketplaceArchiveOrders,
].sort((a, b) => b.number.localeCompare(a.number));
