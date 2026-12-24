import type { MyOrdersFilterCounts } from "@/app/helpers/dashboard/myOrdersView";
import type { AdminFailedRefund, AdminOrderRow, AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";
import type { FulfillmentStatus, OrderStatus, ShopperOrderSummary } from "@/app/lib/global/orderTypes";

/* What the three order lists and the order pages get from a read. A failed read is never an empty list. */

/** One row of My orders. */
export type MyOrder = ShopperOrderSummary;

export type MyOrdersList = Paginated<MyOrder> & {
  /** Every order the shopper has, not one of the filtered ones. */
  orderCount: number;
  storeCount: number;
  /** The counts on the status pills: the search narrows every one of them. */
  filterCounts: MyOrdersFilterCounts;
};

/* The three fields beside the rows are about all of the store's orders, whatever the filters. */
export type VendorOrderList = Paginated<VendorOrderSummary> & {
  /** `all: 0` means the store has never had an order. */
  counts: Record<"all" | OrderStatus, number>;
  /** Confirmed orders by delivery step: an expired or cancelled one has nothing to pack. */
  confirmed_by_delivery: Record<FulfillmentStatus, number>;
  /** The oldest order that is confirmed, paid and waiting to be packed. */
  next_to_prepare: VendorOrderSummary | null;
};

/* The fields beside the rows are about all orders, whatever the filters. */
export type AdminOrdersList = Paginated<AdminOrderRow> & {
  all_count: number;
  /** Every store that was ever approved, A to Z. */
  filter_stores: Pick<AdminOrderStoreTile, "slug" | "name">[];
  oldest_failed_refund: AdminFailedRefund | null;
  open_refund_failed_count: number;
};

export type OrderListLoad<List> = { ok: true; list: List } | { ok: false };

/** `order` is null when there is no such order for this viewer. */
export type OrderLoad<Order> = { ok: true; order: Order | null } | { ok: false };
