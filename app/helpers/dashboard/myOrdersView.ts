import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/** The status filters of My orders, in the order they show in the row. */
export const myOrdersStatusFilters = ["on-the-way", "delivered", "closed", "waiting"] as const;

export type MyOrdersStatusFilter = (typeof myOrdersStatusFilters)[number];
export type MyOrdersFilter = "all" | MyOrdersStatusFilter;

export type MyOrdersFilterCounts = Record<MyOrdersFilter, number>;

export type MyOrdersAddress = {
  status: MyOrdersFilter;
  q: string;
  page: number;
  scenario: string;
};

/** The `?status=` value; anything unknown means every order. */
export function parseMyOrdersStatus(value: string | undefined): MyOrdersFilter {
  return value && (myOrdersStatusFilters as readonly string[]).includes(value)
    ? (value as MyOrdersStatusFilter)
    : "all";
}

/** One order belongs to one bucket, so the counts add up to the full list. */
export function matchesMyOrdersStatus(order: ShopperOrder, status: MyOrdersFilter): boolean {
  if (status === "all") return true;
  if (status === "waiting") return order.status === "pending_payment";
  if (status === "closed") return order.status === "expired" || order.status === "cancelled";
  if (status === "delivered") {
    return order.status === "confirmed" && order.fulfillment_status === "delivered";
  }
  return order.status === "confirmed" && order.fulfillment_status !== "delivered";
}

/** Searches the order number, the product names saved with the order and the store's name. */
export function matchesMyOrdersSearch(order: ShopperOrder, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return (
    order.number.toLowerCase().includes(needle) ||
    order.store.name.toLowerCase().includes(needle) ||
    order.items.some((item) => item.product_name.toLowerCase().includes(needle))
  );
}

/** How many orders each pill shows; the orders have already passed the search. */
export function countMyOrdersFilters(
  searchedOrders: readonly ShopperOrder[],
): MyOrdersFilterCounts {
  const count = (status: MyOrdersFilter) =>
    searchedOrders.filter((order) => matchesMyOrdersStatus(order, status)).length;
  return {
    all: searchedOrders.length,
    "on-the-way": count("on-the-way"),
    delivered: count("delivered"),
    closed: count("closed"),
    waiting: count("waiting"),
  };
}

/*
  Builds a My orders address. The status and the search live in the address,
  and the review switch rides along so a link keeps the state it was made in.
*/
export function myOrdersHref(
  locale: Locale,
  options: {
    status?: MyOrdersFilter;
    q?: string;
    page?: number;
    scenario?: string;
  } = {},
): string {
  const params = new URLSearchParams();
  if (options.status && options.status !== "all") params.set("status", options.status);
  const query = options.q?.trim();
  if (query) params.set("q", query);
  if (options.page && options.page > 1) params.set("page", String(options.page));
  if (options.scenario && options.scenario !== "normal") params.set("mock", options.scenario);
  const search = params.toString();
  return search ? `${routes.myOrders(locale)}?${search}` : routes.myOrders(locale);
}

/** Reads the list's address parts into the shape the screen hands down. */
export function readMyOrdersAddress(values: {
  status: string;
  q: string;
  page: number;
  scenario: string;
}): MyOrdersAddress {
  return {
    status: parseMyOrdersStatus(values.status),
    q: values.q.trim(),
    page: values.page,
    scenario: values.scenario,
  };
}
