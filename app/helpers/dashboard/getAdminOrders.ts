import { adminReadScenario, adminPageNumber, matchingText } from "@/app/helpers/dashboard/adminIndex";
import {
  failedRefund,
  openRefundAlerts,
  orderRow,
  storesEverApproved,
} from "@/app/helpers/dashboard/adminOrdersSummary";
import { orderSorts } from "@/app/helpers/dashboard/vendorOrdersView";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { pageOf } from "@/app/helpers/global/pageOf";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import type { AdminAddress, AdminOrderRow, AdminScenario } from "@/app/lib/dashboard/adminTypes";

export type AdminOrderFilters = AdminAddress & {
  store?: string;
  status?: string;
  payment?: string;
  delivery?: string;
  q?: string;
  sort?: string;
  page?: string | string[];
};

function sortRows(rows: AdminOrderRow[], sort: string | undefined): AdminOrderRow[] {
  const chosen = filterValue(firstValue(sort), orderSorts);
  return [...rows].sort((first, second) => {
    let difference = 0;
    if (chosen === "oldest") difference = Date.parse(first.placed_at) - Date.parse(second.placed_at);
    else if (chosen === "highest") difference = second.total_cents - first.total_cents;
    else if (chosen === "lowest") difference = first.total_cents - second.total_cents;
    else difference = Date.parse(second.placed_at) - Date.parse(first.placed_at);
    return difference || first.number.localeCompare(second.number);
  });
}

function matchedOrderRows(filters: AdminOrderFilters, scenario: AdminScenario) {
  const store = storesEverApproved().find((candidate) => candidate.slug === filters.store);
  const status = filterValue(filters.status, orderStatuses);
  const payment = filterValue(filters.payment, paymentStatuses);
  const delivery = filterValue(filters.delivery, fulfillmentStatuses);
  const q = firstValue(filters.q);
  const allOrders = scenario === "empty" ? [] : mockOrders;
  const rows = allOrders
    .map((record) => orderRow(record, scenario))
    .filter((row) =>
      (!store || row.store.slug === store.slug)
      && (!status || row.status === status)
      && (!payment || row.payment_status === payment)
      && (!delivery || row.fulfillment_status === delivery)
      && matchingText(`${row.number} ${row.customer_name} ${row.store.name}`, q),
    );
  return { allOrders, rows: sortRows(rows, filters.sort) };
}

export async function getAdminOrders(filters: AdminOrderFilters) {
  // SWAP POINT: GET /admin/orders?store&status&payment&delivery&q&sort&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const { allOrders, rows } = matchedOrderRows(filters, scenario);
  const refundAlerts = openRefundAlerts(scenario);
  return {
    ...pageOf(rows, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.orders),
    all_count: allOrders.length,
    filter_stores: storesEverApproved(),
    oldest_failed_refund: failedRefund(refundAlerts.at(-1), scenario),
    open_refund_failed_count: refundAlerts.length,
  };
}

export type AdminOrdersAnswer = Awaited<ReturnType<typeof getAdminOrders>>;
