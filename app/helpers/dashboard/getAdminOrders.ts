import { adminReadScenario, adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { toAdminOrder } from "@/app/helpers/global/orderViews";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { demoSafeOrder } from "@/app/helpers/dashboard/adminOrderViews";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import type { AdminAddress, AdminOrderRow, AdminScenario } from "@/app/lib/dashboard/adminTypes";

export type AdminOrderFilters = AdminAddress & {
  store?: string;
  status?: string;
  payment?: string;
  delivery?: string;
  page?: string | string[];
};

function matchedOrderRecords(filters: AdminOrderFilters, scenario: AdminScenario) {
  const store = adminStoreRecords.find((record) => record.ever_approved && record.slug === filters.store);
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

function toOrderRow(record: (typeof mockOrders)[number], scenario: AdminScenario): AdminOrderRow {
  const order = toAdminOrder(record);
  const safeOrder = scenario === "demo" ? demoSafeOrder(order) : order;
  return {
    id: safeOrder.id,
    number: safeOrder.number,
    status: safeOrder.status,
    payment_status: safeOrder.payment_status,
    fulfillment_status: safeOrder.fulfillment_status,
    placed_at: safeOrder.placed_at,
    totals: safeOrder.totals,
    store: safeOrder.store,
    customer: safeOrder.customer,
    item_count: safeOrder.items.reduce((sum, line) => sum + line.qty, 0),
  };
}

function openRefundAlerts(scenario: AdminScenario) {
  return scenario === "no-alerts" || scenario === "empty"
    ? []
    : adminAlerts.filter((alert) => alert.type === "refund_failed" && alert.state === "open");
}

export async function getAdminOrders(filters: AdminOrderFilters) {
  // SWAP POINT: GET /admin/orders?store&status&payment&delivery&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const { allOrders, matchedOrders } = matchedOrderRecords(filters, scenario);
  const orders = matchedOrders.map((record) => toOrderRow(record, scenario));
  const failedRefunds = openRefundAlerts(scenario);
  return {
    ...pageOf(orders, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.orders),
    all_count: allOrders.length,
    matching_count: orders.length,
    oldest_refund_failed_order: failedRefunds.at(-1)?.order_number ?? null,
    open_refund_failed_count: failedRefunds.length,
  };
}
