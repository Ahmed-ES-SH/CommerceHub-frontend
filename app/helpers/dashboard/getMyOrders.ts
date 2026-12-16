import {
  countMyOrdersFilters,
  matchesMyOrdersSearch,
  matchesMyOrdersStatus,
  type MyOrdersFilter,
  type MyOrdersFilterCounts,
} from "@/app/helpers/dashboard/myOrdersView";
import { toShopperOrder } from "@/app/helpers/global/orderViews";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { orderCustomers } from "@/app/lib/global/mockData/orders/customers";
import type { Paginated } from "@/app/lib/global/catalogTypes";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

/** Build notes 18: the shopper's orders, 20 per page, newest first. */
const ORDERS_PER_PAGE = 20;

/**
 * The review state shrinks the page so the sample shopper's orders fill
 * several pages; the list itself is unchanged.
 */
const REVIEW_PAGE_SIZE = 2;

/** The signed-in sample shopper is Mona Hassan (build notes 18, sample data). */
const SAMPLE_SHOPPER_ID = orderCustomers.mona.customer.id;

/** One row of My orders: the shopper view, without fees or Stripe ids. */
export type MyOrder = ShopperOrder;

export type MyOrdersList = Paginated<MyOrder> & {
  /** Every order the shopper has, not one of the filtered ones. */
  orderCount: number;
  storeCount: number;
  /** The counts on the status pills: the search narrows every one of them. */
  filterCounts: MyOrdersFilterCounts;
};

export type MyOrdersResult = { ok: true; list: MyOrdersList } | { ok: false };

/*
  GET /shopper/orders: the signed-in shopper's orders from every store.

  SWAP POINT: replace the sample records with the API response, and report a
  failed call as { ok: false }; the page then shows its load-error panel.
*/
export async function getMyOrders(options: {
  page?: number;
  scenario: string;
  status?: MyOrdersFilter;
  q?: string;
}): Promise<MyOrdersResult> {
  if (options.scenario === "failed") return { ok: false };
  // The loading state keeps the page on its skeleton long enough to review it.
  if (options.scenario === "loading") {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }

  const orders = options.scenario === "empty" ? [] : shopperOrders();
  const perPage = options.scenario === "many-pages" ? REVIEW_PAGE_SIZE : ORDERS_PER_PAGE;
  const query = options.q?.trim() ?? "";
  const status = options.status ?? "all";
  const searched = orders.filter((order) => matchesMyOrdersSearch(order, query));
  const shown = searched.filter((order) => matchesMyOrdersStatus(order, status));

  return {
    ok: true,
    list: {
      ...pageOf(shown, options.page ?? 1, perPage),
      orderCount: orders.length,
      storeCount: new Set(orders.map((order) => order.store.slug)).size,
      filterCounts: countMyOrdersFilters(searched),
    },
  };
}

/** Mona's orders, newest first. */
function shopperOrders(): MyOrder[] {
  return mockOrders
    .filter((record) => record.customer.id === SAMPLE_SHOPPER_ID)
    .map(toShopperOrder)
    .sort((first, second) => second.placed_at.localeCompare(first.placed_at));
}

/** The page of the list, clamped the way the search page clamps `?page=`. */
function pageOf(orders: MyOrder[], requested: number, perPage: number): Paginated<MyOrder> {
  const lastPage = Math.max(1, Math.ceil(orders.length / perPage));
  const current = Math.min(Math.max(1, requested), lastPage);

  return {
    data: orders.slice((current - 1) * perPage, current * perPage),
    meta: {
      current_page: current,
      last_page: lastPage,
      per_page: perPage,
      total: orders.length,
    },
  };
}
