import { mockOrders } from "@/app/lib/global/mockData/orders";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

/*
  Copper Kettle's orders out of the global sample set (T008). The vendor
  dashboard shows the same orders as the shopper and the admin, so they are
  picked here instead of copied.
*/

export const COPPER_KETTLE_SLUG = "copper-kettle";

export const copperKettleOrders: MockOrderRecord[] = mockOrders.filter(
  (order) => order.store.slug === COPPER_KETTLE_SLUG,
);
