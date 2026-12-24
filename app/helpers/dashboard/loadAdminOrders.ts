import "server-only";
import { toAdminOrderDetails, toAdminOrdersList } from "@/app/helpers/dashboard/adminOrderMappers";
import type { AdminOrdersAddress } from "@/app/helpers/dashboard/adminOrdersView";
import { readOrder } from "@/app/helpers/dashboard/readOrder";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { orderListQuery } from "@/app/helpers/dashboard/vendorOrdersView";
import { searchText } from "@/app/helpers/global/searchText";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { apiAdminOrderAnswerSchema, apiAdminOrderListSchema } from "@/app/lib/dashboard/adminOrderSchemas";
import type { AdminOrdersList, OrderListLoad, OrderLoad } from "@/app/lib/dashboard/orderListTypes";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/*
  Every store's orders (contracts/admin.md, Orders). Both reads need an admin,
  so the page calls requirePlatformAdmin() before them.
*/

/** The longest web address of a store that the API takes. */
const STORE_MAX_LENGTH = 100;

/** `address` is what adminOrdersAddress() read. A page past the end shows the last one. */
export async function loadAdminOrders(address: AdminOrdersAddress): Promise<OrderListLoad<AdminOrdersList>> {
  const query = orderListQuery(address, ADMIN_PAGE_SIZES.orders);
  const store = searchText(address.filters.store ?? undefined, STORE_MAX_LENGTH);
  if (store) query.set("store", store);
  const list = await readPrivatePage("/api/admin/orders", query, apiAdminOrderListSchema);
  return list ? { ok: true, list: toAdminOrdersList(list) } : { ok: false };
}

/** The order holds the customer's email and address: client components get only what they show. */
export function loadAdminOrder(orderNumber: string): Promise<OrderLoad<AdminOrder>> {
  return readOrder("/api/admin/orders", orderNumber, apiAdminOrderAnswerSchema, toAdminOrderDetails);
}
