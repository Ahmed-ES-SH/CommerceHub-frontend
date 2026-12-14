import { adminReadScenario, adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import {
  failedRefund,
  newestOrderStores,
  openRefundAlerts,
  orderRow,
  storesEverApproved,
} from "@/app/helpers/dashboard/adminOrdersSummary";
import { pageOf } from "@/app/helpers/global/pageOf";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import type { AdminAddress, AdminScenario } from "@/app/lib/dashboard/adminTypes";

export type AdminOrderFilters = AdminAddress & {
  store?: string;
  status?: string;
  payment?: string;
  delivery?: string;
  page?: string | string[];
};

/** The store tiles above the list are a quick filter, so they stay few. */
const STORE_TILES = 7;

function matchedOrderRecords(filters: AdminOrderFilters, scenario: AdminScenario) {
  const store = storesEverApproved().find((candidate) => candidate.slug === filters.store);
  const status = filterValue(filters.status, orderStatuses);
  const payment = filterValue(filters.payment, paymentStatuses);
  const delivery = filterValue(filters.delivery, fulfillmentStatuses);
  const allOrders = scenario === "empty" ? [] : mockOrders;
  const matchedOrders = allOrders.filter((order) =>
    (!store || order.store.slug === store.slug)
    && (!status || order.status === status)
    && (!payment || order.payment_status === payment)
    && (!delivery || order.fulfillment_status === delivery),
  );
  return { allOrders, matchedOrders };
}

export async function getAdminOrders(filters: AdminOrderFilters) {
  // SWAP POINT: GET /admin/orders?store&status&payment&delivery&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  // The planned answer does not have the photo, the item count, the tiles or the failed refund yet.
  const scenario = await adminReadScenario(filters);
  const { allOrders, matchedOrders } = matchedOrderRecords(filters, scenario);
  const refundAlerts = openRefundAlerts(scenario);
  const storesWithOrders = newestOrderStores(allOrders);
  return {
    ...pageOf(
      matchedOrders.map((record) => orderRow(record, scenario)),
      adminPageNumber(filters.page),
      ADMIN_PAGE_SIZES.orders,
    ),
    all_count: allOrders.length,
    stores_with_orders_count: storesWithOrders.length,
    newest_order_stores: storesWithOrders.slice(0, STORE_TILES),
    filter_stores: storesEverApproved(),
    oldest_failed_refund: failedRefund(refundAlerts.at(-1), scenario),
    open_refund_failed_count: refundAlerts.length,
  };
}

export type AdminOrdersAnswer = Awaited<ReturnType<typeof getAdminOrders>>;
