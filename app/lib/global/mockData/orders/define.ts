import { mockProducts } from "@/app/lib/global/mockData";
import { mockStores } from "@/app/lib/global/mockData/stores";
import type {
  AdminOrder,
  AdminOrderItem,
  AdminOrderStore,
  StoreStatus,
} from "@/app/lib/global/orderTypes";
import { FREE_SHIPPING_MIN_CENTS, SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";

/*
  Source records for sample orders. Only app/helpers/global/orderViews.ts (and
  dashboard/website order helpers) may read this tree, deriving audience-safe
  ShopperOrder, VendorOrder and AdminOrder views from each single source record.
*/
export type MockOrderRecord = AdminOrder;

const TAX_RATE = 0.14;
const PLATFORM_FEE_RATE = 0.05;

export function computeOrderMoney(subtotalCents: number, discountCents = 0) {
  const afterDiscount = subtotalCents - discountCents;
  const shipping_cents = afterDiscount >= FREE_SHIPPING_MIN_CENTS ? 0 : SHIPPING_FEE_CENTS;
  const tax_cents = Math.round(afterDiscount * TAX_RATE);
  const grand_total_cents = afterDiscount + shipping_cents + tax_cents;
  const platform_fee_cents = Math.round(afterDiscount * PLATFORM_FEE_RATE);
  const vendor_share_cents = grand_total_cents - platform_fee_cents;

  return {
    totals: {
      subtotal_cents: subtotalCents,
      discount_cents: discountCents,
      shipping_cents,
      tax_cents,
      grand_total_cents,
    },
    platform_fee_cents,
    vendor_share_cents,
  };
}

const storeOwners: Record<string, string> = {
  "northwind-knits": "Ingrid Olsen",
  "salt-lane-tea": "Yusuf Rahman",
  "copper-kettle": "Karim Mansour",
  "paper-and-pine": "Clara Weiss",
  "byte-bazaar": "Dev Patel",
  "moss-and-mortar": "Leila Haddad",
};

function resolveOrderStore(slug: string, status: StoreStatus = "active"): AdminOrderStore {
  const found = mockStores.find((store) => store.slug === slug);
  if (!found) throw new Error(`Unknown mock store slug: ${slug}`);
  return {
    id: found.id,
    slug: found.slug,
    name: found.name,
    initials: found.initials,
    owner_name: storeOwners[slug] ?? "Demo Seller",
    theme: found.theme,
    status,
  };
}

export function orderItem(
  itemId: string,
  storeSlug: string,
  productSlug: string,
  variantIndex: number,
  qty: number,
): AdminOrderItem {
  const product = mockProducts.find(
    (candidate) => candidate.store_slug === storeSlug && candidate.slug === productSlug,
  );
  if (!product) throw new Error(`Unknown mock product: ${storeSlug}/${productSlug}`);
  const variant = product.variants[variantIndex];
  if (!variant) throw new Error(`Unknown variant index ${variantIndex} on ${productSlug}`);

  return {
    id: itemId,
    product_id: product.id,
    product_slug: product.slug,
    product_name: product.name,
    variant_id: variant.id,
    variant_title: variant.title,
    sku: variant.sku,
    unit_price_cents: variant.price_cents,
    qty,
    line_total_cents: variant.price_cents * qty,
    icon: product.icon,
    image: product.images[0] ?? null,
  };
}

type DerivedOrderFields =
  | "store"
  | "totals"
  | "platform_fee_cents"
  | "vendor_share_cents"
  | "reversed_share_cents";

type NullableOrderFields =
  | "coupon_code"
  | "paid_amount_cents"
  | "stripe_checkout_session_id"
  | "stripe_payment_intent_id"
  | "stripe_refund_id"
  | "payment_event"
  | "linked_alert"
  | "reserved_until"
  | "paid_at"
  | "refunded_at"
  | "shipped_at"
  | "delivered_at"
  | "available_at"
  | "restocked_at";

export type OrderSeed = Omit<MockOrderRecord, DerivedOrderFields | NullableOrderFields> &
  Partial<Pick<MockOrderRecord, NullableOrderFields>> & {
    store_slug: string;
    store_status?: StoreStatus;
    discount_cents?: number;
  };

export function defineOrder(seed: OrderSeed): MockOrderRecord {
  const subtotal = seed.items.reduce((sum, line) => sum + line.line_total_cents, 0);
  const money = computeOrderMoney(subtotal, seed.discount_cents ?? 0);
  const isConfirmed = seed.status === "confirmed";
  const wasConfirmed = seed.history.some((entry) => entry.axis === "order" && entry.to === "confirmed");
  // reserved_until belongs strictly to orders awaiting payment (data-model.md).
  const reserved_until = seed.status === "pending_payment" ? (seed.reserved_until ?? null) : null;

  return {
    id: seed.id,
    number: seed.number,
    status: seed.status,
    payment_status: seed.payment_status,
    fulfillment_status: seed.fulfillment_status,
    store: resolveOrderStore(seed.store_slug, seed.store_status),
    customer: seed.customer,
    totals: money.totals,
    coupon_code: seed.coupon_code ?? null,
    platform_fee_cents: isConfirmed ? money.platform_fee_cents : 0,
    vendor_share_cents: isConfirmed ? money.vendor_share_cents : 0,
    reversed_share_cents: !isConfirmed && wasConfirmed ? money.vendor_share_cents : null,
    paid_amount_cents: seed.paid_amount_cents ?? null,
    stripe_checkout_session_id: seed.stripe_checkout_session_id ?? null,
    stripe_payment_intent_id: seed.stripe_payment_intent_id ?? null,
    stripe_refund_id: seed.stripe_refund_id ?? null,
    payment_event: seed.payment_event ?? null,
    linked_alert: seed.linked_alert ?? null,
    shipping_address: seed.shipping_address,
    reserved_until,
    placed_at: seed.placed_at,
    paid_at: seed.paid_at ?? null,
    refunded_at: seed.refunded_at ?? null,
    shipped_at: seed.shipped_at ?? null,
    delivered_at: seed.delivered_at ?? null,
    available_at: seed.available_at ?? null,
    restocked_at: seed.restocked_at ?? null,
    items: seed.items,
    history: seed.history,
  };
}
