import {
  filterValue,
  nextToPrepare,
  toOrderSummary,
  vendorPage,
} from "@/app/helpers/dashboard/vendorIndex";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";
import {
  fulfillmentStatuses,
  orderStatuses,
  paymentStatuses,
  type FulfillmentStatus,
  type OrderStatus,
} from "@/app/lib/global/orderTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

/*
  The seller's orders (build notes 7): the list with its three filters, and
  one order in the seller's view.
*/

export type VendorOrderFilters = {
  status?: string;
  payment?: string;
  delivery?: string;
  q?: string;
  sort?: string;
  page?: number;
};

export type VendorOrderList = Paginated<VendorOrderSummary> & {
  /** How many orders each status holds, for the numbers above the list. */
  counts: Record<OrderStatus, number>;
  /** Confirmed orders by delivery step: an expired or cancelled one has nothing to pack. */
  confirmed_by_delivery: Record<FulfillmentStatus, number>;
  /** The oldest order that is confirmed, paid and waiting to be packed. */
  next_to_prepare: VendorOrderSummary | null;
};

/** The orders whose number or customer name contains the search word. */
function searchOrders(orders: MockOrderRecord[], query: string | undefined): MockOrderRecord[] {
  const needle = query?.trim().toLocaleLowerCase();
  if (!needle) return orders;
  return orders.filter(
    (order) =>
      order.number.toLocaleLowerCase().includes(needle) ||
      order.customer.name.toLocaleLowerCase().includes(needle),
  );
}

/** The list in the chosen order; the API sends it newest first. */
function sortOrders(orders: MockOrderRecord[], sort: string | undefined): MockOrderRecord[] {
  if (sort === "oldest") return [...orders].reverse();
  if (sort === "highest") {
    return [...orders].sort(
      (first, second) =>
        second.totals.grand_total_cents - first.totals.grand_total_cents,
    );
  }
  if (sort === "lowest") {
    return [...orders].sort(
      (first, second) =>
        first.totals.grand_total_cents - second.totals.grand_total_cents,
    );
  }
  return orders;
}

/** The orders that answer the filters of the address. */
function matchedOrders(
  orders: MockOrderRecord[],
  filters: { status: OrderStatus | null; payment: string | null; delivery: string | null },
): MockOrderRecord[] {
  return orders.filter((order) => {
    if (filters.status && order.status !== filters.status) return false;
    if (filters.payment && order.payment_status !== filters.payment) return false;
    if (filters.delivery && order.fulfillment_status !== filters.delivery) return false;
    return true;
  });
}

/** How many orders each status holds, for the numbers above the list. */
export function orderCounts(orders: MockOrderRecord[]): Record<OrderStatus, number> {
  return {
    pending_payment: orders.filter((order) => order.status === "pending_payment").length,
    confirmed: orders.filter((order) => order.status === "confirmed").length,
    expired: orders.filter((order) => order.status === "expired").length,
    cancelled: orders.filter((order) => order.status === "cancelled").length,
  };
}

/** How many confirmed orders sit at each delivery step. */
function confirmedByDelivery(orders: MockOrderRecord[]): Record<FulfillmentStatus, number> {
  const confirmed = orders.filter((order) => order.status === "confirmed");
  const at = (step: FulfillmentStatus) =>
    confirmed.filter((order) => order.fulfillment_status === step).length;
  return {
    unfulfilled: at("unfulfilled"),
    processing: at("processing"),
    shipped: at("shipped"),
    delivered: at("delivered"),
  };
}

/** GET /vendor/orders: the orders of the store, filtered and paged. */
export async function getVendorOrders(
  filters: VendorOrderFilters,
  scenario: string,
): Promise<VendorOrderList> {
  // A store that cannot sell has no orders (vendorStates.ts).
  const storeOrders = vendorState(scenario).has_orders ? copperKettleOrders : [];
  const orders = scenario === "empty" ? [] : storeOrders;
  const matched =
    scenario === "no-results"
      ? []
      : sortOrders(
          searchOrders(
            matchedOrders(orders, {
              status: filterValue(filters.status, orderStatuses),
              payment: filterValue(filters.payment, paymentStatuses),
              delivery: filterValue(filters.delivery, fulfillmentStatuses),
            }),
            filters.q,
          ),
          filters.sort,
        );

  return {
    ...vendorPage(matched.map(toOrderSummary), filters.page),
    counts: orderCounts(orders),
    confirmed_by_delivery: confirmedByDelivery(orders),
    next_to_prepare: nextToPrepare(orders),
  };
}
