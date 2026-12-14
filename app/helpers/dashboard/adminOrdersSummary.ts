import { demoSafeOrder } from "@/app/helpers/dashboard/adminOrderViews";
import { toAdminOrder } from "@/app/helpers/global/orderViews";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import type {
  AdminAlert,
  AdminFailedRefund,
  AdminOrderFirstItem,
  AdminOrderRow,
  AdminOrderStoreTile,
  AdminScenario,
} from "@/app/lib/dashboard/adminTypes";
import { mockOrders, type MockOrderRecord } from "@/app/lib/global/mockData/orders";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/*
  The parts of the Orders answer, cut down to what the page shows. People's
  names pass through demoSafeOrder() before they leave this file.
*/

function safeOrder(record: MockOrderRecord, scenario: AdminScenario): AdminOrder {
  const order = toAdminOrder(record);
  return scenario === "demo" ? demoSafeOrder(order) : order;
}

function storeTile({ slug, name, initials, theme }: AdminOrder["store"]): AdminOrderStoreTile {
  return { slug, name, initials, theme };
}

function firstItem(order: AdminOrder): AdminOrderFirstItem {
  const { product_name, icon, image } = order.items[0];
  return { product_name, icon, image };
}

export function orderRow(record: MockOrderRecord, scenario: AdminScenario): AdminOrderRow {
  const order = safeOrder(record, scenario);
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    payment_status: order.payment_status,
    fulfillment_status: order.fulfillment_status,
    placed_at: order.placed_at,
    store: storeTile(order.store),
    customer_name: order.customer.name,
    total_cents: order.totals.grand_total_cents,
    item_count: order.items.reduce((sum, line) => sum + line.qty, 0),
    first_item: firstItem(order),
  };
}

/** Every store with an order, the one with the newest order first. */
export function newestOrderStores(newestFirst: readonly MockOrderRecord[]): AdminOrderStoreTile[] {
  const tiles = new Map<string, AdminOrderStoreTile>();
  for (const { store } of newestFirst) {
    if (!tiles.has(store.slug)) tiles.set(store.slug, storeTile(store));
  }
  return [...tiles.values()];
}

/** The choices of the Store filter, A to Z. A store that never opened has no orders to look for. */
export function storesEverApproved(): Pick<AdminOrderStoreTile, "slug" | "name">[] {
  return adminStoreRecords
    .filter((record) => record.ever_approved)
    .map(({ slug, name }) => ({ slug, name }))
    .sort((first, second) => first.name.localeCompare(second.name));
}

/** The open "Refund failed" alerts, newest first like every alert list. */
export function openRefundAlerts(scenario: AdminScenario): AdminAlert[] {
  return scenario === "no-alerts" || scenario === "empty"
    ? []
    : adminAlerts.filter((alert) => alert.type === "refund_failed" && alert.state === "open");
}

export function failedRefund(
  alert: AdminAlert | undefined,
  scenario: AdminScenario,
): AdminFailedRefund | null {
  const record = alert && mockOrders.find((candidate) => candidate.number === alert.order_number);
  if (!record) return null;
  const order = safeOrder(record, scenario);
  return {
    order_number: order.number,
    customer_name: order.customer.name,
    amount_cents: alert.amount_cents,
    alerted_at: alert.created_at,
    store: storeTile(order.store),
    first_item: firstItem(order),
  };
}
