import {
  toHistoryEntry,
  toOrderBody,
  toOrderHeader,
  toOrderItem,
  toStoreLook,
} from "@/app/helpers/global/orderMappers";
import { mapItemImage } from "@/app/helpers/website/cartMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import type {
  ApiAdminOrder,
  ApiAdminOrderList,
  ApiAdminOrderStore,
  ApiAdminOrderSummary,
  ApiAlert,
} from "@/app/lib/dashboard/adminOrderSchemas";
import type { AdminFailedRefund, AdminOrderFirstItem, AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrdersList } from "@/app/lib/dashboard/orderListTypes";
import type { ApiFirstItem } from "@/app/lib/global/orderSchemas";
import {
  refundFailureReasons,
  type AdminOrder,
  type AdminOrderHistoryEntry,
  type AdminOrderStoreSummary,
  type OrderAlert,
  type RefundFailureReason,
} from "@/app/lib/global/orderTypes";

/* How the admin's answers map onto adminTypes.ts and orderTypes.ts. */

export function toAdminStoreSummary(store: ApiAdminOrderStore): AdminOrderStoreSummary {
  return { ...toStoreLook(store), initials: store.initials };
}

function toFirstItem({ product_name, image }: ApiFirstItem): AdminOrderFirstItem {
  // The row names no product address, so there is no icon of its own to draw.
  return { product_name, image: mapItemImage(image, product_name), icon: NEUTRAL_PRODUCT_ICON };
}

function toRow(record: ApiAdminOrderSummary): AdminOrderRow {
  return {
    ...toOrderHeader(record),
    paid_at: record.paid_at,
    store: toAdminStoreSummary(record.store),
    customer_name: record.customer_name,
    total_cents: record.grand_total_cents,
    item_count: record.item_count,
    first_item: toFirstItem(record.first_item),
  };
}

function toFailedRefund(
  record: NonNullable<ApiAdminOrderList["meta"]["oldest_failed_refund"]>,
): AdminFailedRefund {
  return {
    ...record,
    store: toAdminStoreSummary(record.store),
    first_item: toFirstItem(record.first_item),
  };
}

export function toAdminOrdersList({ data, meta }: ApiAdminOrderList): AdminOrdersList {
  const { all_count, filter_stores, oldest_failed_refund, open_refund_failed_count, ...page } = meta;
  return {
    data: data.map(toRow),
    meta: page,
    all_count,
    filter_stores,
    oldest_failed_refund: oldest_failed_refund && toFailedRefund(oldest_failed_refund),
    open_refund_failed_count,
  };
}

export function toOrderAlert(record: ApiAlert): OrderAlert {
  return {
    id: String(record.id),
    type: record.type,
    state: record.resolved_at === null ? "open" : "resolved",
    order_number: record.order?.number ?? null,
    store: record.store && { id: String(record.store.id), name: record.store.name },
    created_at: record.created_at,
    resolved_at: record.resolved_at,
    resolved_by: record.resolved_by,
    resolution_note: record.resolution_note,
  };
}

/** A reason this page has no words for is told as "Stripe didn't say why". */
function toRefundReason(reason: string | null): RefundFailureReason | null {
  if (reason === null) return null;
  return refundFailureReasons.find((known) => known === reason) ?? "unknown";
}

function toAdminHistoryEntry(entry: ApiAdminOrder["history"][number]): AdminOrderHistoryEntry {
  return { ...toHistoryEntry(entry), actor_name: entry.actor_name, payment_event: entry.payment_event };
}

export function toAdminOrderDetails(record: ApiAdminOrder): AdminOrder {
  const { customer, store } = record;
  return {
    ...toOrderBody(record),
    items: record.items.map(toOrderItem),
    history: record.history.map(toAdminHistoryEntry),
    store: { ...toAdminStoreSummary(store), status: store.status, owner_name: store.owner_name },
    customer: { ...customer, id: String(customer.id) },
    expired_at: record.expired_at,
    cancelled_at: record.cancelled_at,
    platform_fee_cents: record.platform_fee_cents,
    fee_base_cents: record.fee_base_cents,
    vendor_share_cents: record.vendor_share_cents,
    available_at: record.available_at,
    reversed_share_cents: record.reversed_share_cents,
    reversed_at: record.reversed_at,
    restocked_at: record.restocked_at,
    paid_amount_cents: record.paid_amount_cents,
    refund_failure_reason: toRefundReason(record.refund_failure_reason),
    alerts: record.alerts.map(toOrderAlert),
  };
}
