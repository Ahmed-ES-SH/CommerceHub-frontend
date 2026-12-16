import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";
import { mockStores } from "@/app/lib/global/mockData/stores";
import type {
  AdminOrder,
  AdminOrderItem,
  OrderHistoryEntry,
  ShippingAddress,
  ShopperOrder,
  ShopperOrderItem,
  VendorOrder,
  VendorOrderItem,
} from "@/app/lib/global/orderTypes";

function copyAddress(address: ShippingAddress): ShippingAddress {
  return {
    recipient_name: address.recipient_name,
    line1: address.line1,
    ...(address.line2 !== undefined ? { line2: address.line2 } : {}),
    city: address.city,
    ...(address.state !== undefined ? { state: address.state } : {}),
    postal_code: address.postal_code,
    country: address.country,
    ...(address.phone !== undefined ? { phone: address.phone } : {}),
  };
}

function toShopperItem(item: AdminOrderItem): ShopperOrderItem {
  return {
    id: item.id,
    product_id: item.product_id,
    product_slug: item.product_slug,
    product_name: item.product_name,
    variant_id: item.variant_id,
    variant_title: item.variant_title,
    unit_price_cents: item.unit_price_cents,
    qty: item.qty,
    line_total_cents: item.line_total_cents,
    icon: item.icon,
    image: item.image,
  };
}

function toVendorItem(item: AdminOrderItem): VendorOrderItem {
  return {
    ...toShopperItem(item),
    sku: item.sku,
  };
}

function copyHistory(entry: OrderHistoryEntry, hideVendorName: boolean): OrderHistoryEntry {
  const hideName = entry.actor_type === "admin" || (hideVendorName && entry.actor_type === "vendor");
  return {
    ...entry,
    actor_name: hideName ? undefined : entry.actor_name,
  };
}

function copyOrderBase(record: MockOrderRecord, hideVendorName: boolean) {
  return {
    id: record.id,
    number: record.number,
    status: record.status,
    payment_status: record.payment_status,
    fulfillment_status: record.fulfillment_status,
    totals: { ...record.totals },
    coupon_code: record.coupon_code,
    shipping_address: copyAddress(record.shipping_address),
    reserved_until: record.status === "pending_payment" ? record.reserved_until : null,
    placed_at: record.placed_at,
    paid_at: record.paid_at,
    refunded_at: record.refunded_at,
    shipped_at: record.shipped_at,
    delivered_at: record.delivered_at,
    history: record.history.map((entry) => copyHistory(entry, hideVendorName)),
  };
}

/*
  Explicit field projection guarantees ShopperOrder never carries platform fees,
  vendor shares, customer emails, Stripe ids or seller/admin personal names.
*/
export function toShopperOrder(record: MockOrderRecord): ShopperOrder {
  const store = mockStores.find((candidate) => candidate.slug === record.store.slug);
  return {
    ...copyOrderBase(record, true),
    store: {
      slug: record.store.slug,
      name: record.store.name,
      theme: record.store.theme,
      status: record.store.status,
      hero_image: store?.hero_image ?? null,
      logo: store?.logo ?? null,
      category: store?.category ?? null,
    },
    items: record.items.map(toShopperItem),
  };
}

export function toVendorOrder(record: MockOrderRecord): VendorOrder {
  return {
    ...copyOrderBase(record, false),
    customer: { id: record.customer.id, name: record.customer.name },
    fee_base_cents: record.totals.subtotal_cents - record.totals.discount_cents,
    platform_fee_cents: record.platform_fee_cents,
    vendor_share_cents: record.vendor_share_cents,
    reversed_share_cents: record.reversed_share_cents,
    available_at: record.available_at,
    restocked_at: record.restocked_at,
    items: record.items.map(toVendorItem),
  };
}

export function toAdminOrder(record: MockOrderRecord): AdminOrder {
  return {
    ...copyOrderBase(record, false),
    store: { ...record.store },
    customer: { ...record.customer },
    platform_fee_cents: record.platform_fee_cents,
    vendor_share_cents: record.vendor_share_cents,
    reversed_share_cents: record.reversed_share_cents,
    paid_amount_cents: record.paid_amount_cents,
    stripe_checkout_session_id: record.stripe_checkout_session_id,
    stripe_payment_intent_id: record.stripe_payment_intent_id,
    stripe_refund_id: record.stripe_refund_id,
    payment_event: record.payment_event ? { ...record.payment_event } : null,
    linked_alert: record.linked_alert ? { ...record.linked_alert } : null,
    available_at: record.available_at,
    restocked_at: record.restocked_at,
    items: record.items.map(toVendorItem),
    history: record.history.map((entry) => ({ ...entry })),
  };
}
