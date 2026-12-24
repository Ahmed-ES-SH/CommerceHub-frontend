import { mapItemImage } from "@/app/helpers/website/cartMappers";
import { sampleProductIcon } from "@/app/helpers/website/catalogFallback";
import { mapTheme, storeLogoUrl } from "@/app/helpers/website/catalogMappers";
import type {
  ApiFullOrder,
  ApiHistoryEntry,
  ApiOrderHeader,
  ApiOrderItem,
  ApiOrderStore,
} from "@/app/lib/global/orderSchemas";
import type { OrderHistoryEntry, VendorOrderItem } from "@/app/lib/global/orderTypes";

/*
  How the shared shapes of the order API map onto orderTypes.ts. Ids are
  integers in Laravel and strings here, but a history entry's stay numbers,
  because the history is sorted by them.
*/

export function toOrderHeader(record: ApiOrderHeader) {
  return {
    id: record.number,
    number: record.number,
    placed_at: record.created_at,
    status: record.status,
    payment_status: record.payment_status,
    fulfillment_status: record.fulfillment_status,
  };
}

export function toOrderItem(item: ApiOrderItem): VendorOrderItem {
  return {
    id: String(item.variant_id),
    product_id: String(item.product_id),
    product_slug: item.product_slug,
    product_name: item.product_name,
    variant_id: String(item.variant_id),
    variant_title: item.variant_label,
    sku: item.sku,
    unit_price_cents: item.unit_price_cents,
    qty: item.quantity,
    line_total_cents: item.line_total_cents,
    icon: sampleProductIcon(item.product_slug),
    image: mapItemImage(item.image, item.product_name),
  };
}

/** Everything of an order in full but its items and history, which differ by viewer. */
export function toOrderBody(record: ApiFullOrder) {
  return {
    ...toOrderHeader(record),
    totals: {
      subtotal_cents: record.subtotal_cents,
      discount_cents: record.discount_cents,
      shipping_cents: record.shipping_cents,
      tax_cents: record.tax_cents,
      grand_total_cents: record.grand_total_cents,
    },
    coupon_code: record.coupon_code,
    shipping_address: record.shipping_address,
    paid_at: record.paid_at,
    refunded_at: record.refunded_at,
    shipped_at: record.shipped_at,
    delivered_at: record.delivered_at,
  };
}

/** The status that changed, under the name the pages use for it. */
function toStatusChange(entry: ApiHistoryEntry) {
  switch (entry.axis) {
    case "status":
      return { axis: "order" as const, from: entry.from, to: entry.to };
    case "payment_status":
      return { axis: "payment" as const, from: entry.from, to: entry.to };
    case "fulfillment_status":
      return { axis: "delivery" as const, from: entry.from, to: entry.to };
  }
}

export function toHistoryEntry(entry: ApiHistoryEntry): OrderHistoryEntry {
  return {
    ...toStatusChange(entry),
    id: entry.id,
    save_id: entry.save_id,
    actor_type: entry.actor_type,
    reason: entry.reason,
    at: entry.at,
  };
}

/** A store's name and look, with its logo only when there is a picture to show. */
export function toStoreLook(store: ApiOrderStore) {
  const logoUrl = storeLogoUrl(store.logo);
  return {
    id: String(store.id),
    slug: store.slug,
    name: store.name,
    theme: mapTheme(store.theme),
    logo: logoUrl ? { urls: logoUrl } : null,
  };
}
