import { toHistoryEntry, toOrderBody, toOrderHeader, toOrderItem, toStoreLook } from "@/app/helpers/global/orderMappers";
import { shopperReason } from "@/app/helpers/global/shopperReason";
import type { ApiMyOrder, ApiMyOrderList, ApiMyOrderSummary } from "@/app/lib/dashboard/myOrderSchemas";
import type { MyOrdersList } from "@/app/lib/dashboard/orderListTypes";
import type { ShopperHistoryEntry, ShopperOrder, ShopperOrderSummary } from "@/app/lib/global/orderTypes";

/* How the shopper's answers map onto orderTypes.ts. */

function toStore(store: ApiMyOrderSummary["store"]) {
  return { ...toStoreLook(store), is_available: store.is_available };
}

function toShopperHistoryEntry(entry: ApiMyOrder["history"][number]): ShopperHistoryEntry {
  const mapped = toHistoryEntry(entry);
  return { ...mapped, reason: shopperReason(mapped.reason) };
}

function toSummary(record: ApiMyOrderSummary): ShopperOrderSummary {
  return {
    ...toOrderHeader(record),
    store: toStore(record.store),
    items: record.items.map(toOrderItem),
    totals: { grand_total_cents: record.grand_total_cents },
    reserved_until: record.reserved_until,
    checkout_url: record.checkout_url,
  };
}

export function toMyOrdersList({ data, meta }: ApiMyOrderList): MyOrdersList {
  const { counts, orders_count, stores_count, ...page } = meta;
  return {
    data: data.map(toSummary),
    meta: page,
    orderCount: orders_count,
    storeCount: stores_count,
    filterCounts: {
      all: counts.all,
      waiting: counts.waiting,
      "on-the-way": counts.on_the_way,
      delivered: counts.delivered,
      closed: counts.closed,
    },
  };
}

export function toMyOrder(record: ApiMyOrder): ShopperOrder {
  return {
    ...toOrderBody(record),
    store: toStore(record.store),
    items: record.items.map(toOrderItem),
    history: record.history.map(toShopperHistoryEntry),
    reserved_until: record.reserved_until,
    checkout_url: record.checkout_url,
  };
}
