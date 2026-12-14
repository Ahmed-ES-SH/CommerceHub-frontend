import { copperKettleRecentOrders } from "@/app/lib/global/mockData/orders/copperKettle";
import { copperKettleArchiveOrders } from "@/app/lib/global/mockData/orders/copperKettleArchive";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders/define";
import { marketplaceRecentOrders } from "@/app/lib/global/mockData/orders/marketplace";
import { marketplaceArchiveOrders } from "@/app/lib/global/mockData/orders/marketplaceArchive";

/*
  Single source of sample orders, newest first. Only helpers in app/helpers/
  import this file; components receive ShopperOrder, VendorOrder or AdminOrder
  from those helpers.
*/
export type { MockOrderRecord } from "@/app/lib/global/mockData/orders/define";

export const mockOrders: readonly MockOrderRecord[] = [
  ...copperKettleRecentOrders,
  ...copperKettleArchiveOrders,
  ...marketplaceRecentOrders,
  ...marketplaceArchiveOrders,
].sort((a, b) => b.number.localeCompare(a.number));
