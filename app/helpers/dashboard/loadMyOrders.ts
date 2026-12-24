import "server-only";
import { toMyOrder, toMyOrdersList } from "@/app/helpers/dashboard/myOrderMappers";
import type { MyOrdersAddress, MyOrdersStatusFilter } from "@/app/helpers/dashboard/myOrdersView";
import { readOrder } from "@/app/helpers/dashboard/readOrder";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { ORDER_SEARCH_MAX_LENGTH, searchText } from "@/app/helpers/global/searchText";
import { apiMyOrderAnswerSchema, apiMyOrderListSchema } from "@/app/lib/dashboard/myOrderSchemas";
import type { MyOrdersList, OrderListLoad, OrderLoad } from "@/app/lib/dashboard/orderListTypes";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

/*
  The shopper's own orders (contracts/customer.md, Order list). Both reads need
  a signed-in person, so the page calls requireSignedIn() before them.
*/

/** Build notes 18. */
const ORDERS_PER_PAGE = 20;

/** The address's status filters as the API's groups. */
const GROUPS: Record<MyOrdersStatusFilter, string> = {
  waiting: "waiting",
  "on-the-way": "on_the_way",
  delivered: "delivered",
  closed: "closed",
};

type MyOrdersQuery = Partial<Pick<MyOrdersAddress, "status" | "q" | "page">>;

function listQuery({ status = "all", q, page = 1 }: MyOrdersQuery): URLSearchParams {
  const query = new URLSearchParams({
    page: String(Number.isSafeInteger(page) && page > 0 ? page : 1),
    per_page: String(ORDERS_PER_PAGE),
  });
  if (status !== "all") query.set("group", GROUPS[status]);
  const search = searchText(q, ORDER_SEARCH_MAX_LENGTH);
  if (search) query.set("q", search);
  return query;
}

/** A page past the end shows the last one. */
export async function loadMyOrders(address: MyOrdersQuery = {}): Promise<OrderListLoad<MyOrdersList>> {
  const list = await readPrivatePage("/api/orders", listQuery(address), apiMyOrderListSchema);
  return list ? { ok: true, list: toMyOrdersList(list) } : { ok: false };
}

export function loadMyOrder(orderNumber: string): Promise<OrderLoad<ShopperOrder>> {
  return readOrder("/api/orders", orderNumber, apiMyOrderAnswerSchema, toMyOrder);
}
