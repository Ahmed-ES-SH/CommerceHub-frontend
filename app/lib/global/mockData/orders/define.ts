import { mockProducts } from "@/app/lib/global/mockData";
import type { MockCustomer } from "@/app/lib/global/mockData/orders/customers";
import { mockStores } from "@/app/lib/global/mockData/stores";
import type {
  AdminOrder,
  AdminOrderStore,
  OrderAlert,
  OrderHistoryChange,
  ShopperOrderItem,
} from "@/app/lib/global/orderTypes";
import { FREE_SHIPPING_MIN_CENTS, SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";

/*
  Source records for the sample orders that the dashboard pages without an
  endpoint still count and list. Only the data helpers may read this tree.
*/

/** The alert of a sample order, which the sample Alerts page reads. */
type MockOrderAlert = Pick<OrderAlert, "id" | "type" | "state" | "created_at"> & {
  resolved_by?: string;
  resolved_at?: string;
  resolution_note?: string;
};

type MockOrderItem = Pick<
  ShopperOrderItem,
  "id" | "product_id" | "product_name" | "variant_id" | "variant_title" | "qty" | "line_total_cents" | "icon" | "image"
>;

export type MockOrderRecord = Pick<
  AdminOrder,
  | "id"
  | "number"
  | "status"
  | "payment_status"
  | "fulfillment_status"
  | "totals"
  | "coupon_code"
  | "shipping_address"
  | "placed_at"
  | "paid_at"
  | "refunded_at"
  | "paid_amount_cents"
  | "restocked_at"
> & {
  store: Pick<AdminOrderStore, "id" | "slug" | "name">;
  customer: MockCustomer;
  items: MockOrderItem[];
  linked_alert: MockOrderAlert | null;
  history: OrderHistoryChange[];
};

const TAX_RATE = 0.14;
const PLATFORM_FEE_RATE = 0.05;

export function computeOrderMoney(subtotalCents: number, discountCents = 0) {
  const afterDiscount = subtotalCents - discountCents;
  const shipping_cents = afterDiscount >= FREE_SHIPPING_MIN_CENTS ? 0 : SHIPPING_FEE_CENTS;
  const tax_cents = Math.round(afterDiscount * TAX_RATE);
  const grand_total_cents = afterDiscount + shipping_cents + tax_cents;
  const vendor_share_cents = grand_total_cents - Math.round(afterDiscount * PLATFORM_FEE_RATE);

  return {
    totals: {
      subtotal_cents: subtotalCents,
      discount_cents: discountCents,
      shipping_cents,
      tax_cents,
      grand_total_cents,
    },
    vendor_share_cents,
  };
}

function resolveOrderStore(slug: string): MockOrderRecord["store"] {
  const found = mockStores.find((store) => store.slug === slug);
  if (!found) throw new Error(`Unknown mock store slug: ${slug}`);
  return { id: found.id, slug: found.slug, name: found.name };
}

export function orderItem(
  itemId: string,
  storeSlug: string,
  productSlug: string,
  variantIndex: number,
  qty: number,
): MockOrderItem {
  const product = mockProducts.find(
    (candidate) => candidate.store_slug === storeSlug && candidate.slug === productSlug,
  );
  if (!product) throw new Error(`Unknown mock product: ${storeSlug}/${productSlug}`);
  const variant = product.variants[variantIndex];
  if (!variant) throw new Error(`Unknown variant index ${variantIndex} on ${productSlug}`);

  return {
    id: itemId,
    product_id: product.id,
    product_name: product.name,
    variant_id: variant.id,
    variant_title: variant.title,
    qty,
    line_total_cents: variant.price_cents * qty,
    icon: product.icon,
    image: product.images[0] ?? null,
  };
}

type NullableOrderFields =
  | "coupon_code"
  | "paid_amount_cents"
  | "linked_alert"
  | "paid_at"
  | "refunded_at"
  | "restocked_at";

export type OrderSeed = Omit<MockOrderRecord, "store" | "totals" | NullableOrderFields> &
  Partial<Pick<MockOrderRecord, NullableOrderFields>> & {
    store_slug: string;
    discount_cents?: number;
  };

export function defineOrder(seed: OrderSeed): MockOrderRecord {
  const subtotal = seed.items.reduce((sum, line) => sum + line.line_total_cents, 0);

  return {
    id: seed.id,
    number: seed.number,
    status: seed.status,
    payment_status: seed.payment_status,
    fulfillment_status: seed.fulfillment_status,
    store: resolveOrderStore(seed.store_slug),
    customer: seed.customer,
    totals: computeOrderMoney(subtotal, seed.discount_cents ?? 0).totals,
    coupon_code: seed.coupon_code ?? null,
    paid_amount_cents: seed.paid_amount_cents ?? null,
    linked_alert: seed.linked_alert ?? null,
    shipping_address: seed.shipping_address,
    placed_at: seed.placed_at,
    paid_at: seed.paid_at ?? null,
    refunded_at: seed.refunded_at ?? null,
    restocked_at: seed.restocked_at ?? null,
    items: seed.items,
    history: seed.history,
  };
}
