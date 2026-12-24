import "server-only";
import { readOrder } from "@/app/helpers/dashboard/readOrder";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { toVendorOrderDetails, toVendorOrderList } from "@/app/helpers/dashboard/vendorOrderMappers";
import { orderListQuery, type OrdersAddress } from "@/app/helpers/dashboard/vendorOrdersView";
import type { OrderListLoad, OrderLoad, VendorOrderList } from "@/app/lib/dashboard/orderListTypes";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import { apiVendorOrderAnswerSchema, apiVendorOrderListSchema } from "@/app/lib/dashboard/vendorOrderSchemas";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The store's orders (contracts/vendor.md, Orders). Both reads need the
  seller, so the page calls requireStoreOwner() before them.
*/

/** `address` is what ordersAddress() read. A page past the end shows the last one. */
export async function loadVendorOrders(address: OrdersAddress): Promise<OrderListLoad<VendorOrderList>> {
  const query = orderListQuery(address, LIST_PER_PAGE);
  const list = await readPrivatePage("/api/vendor/orders", query, apiVendorOrderListSchema);
  return list ? { ok: true, list: toVendorOrderList(list) } : { ok: false };
}

export function loadVendorOrder(orderNumber: string): Promise<OrderLoad<VendorOrder>> {
  return readOrder("/api/vendor/orders", orderNumber, apiVendorOrderAnswerSchema, toVendorOrderDetails);
}
