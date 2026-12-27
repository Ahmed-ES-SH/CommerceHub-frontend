import type { Paginated, StoreRef } from "@/app/lib/global/catalogTypes";
import type { OrderTotals, ShopperOrderItem, StoreStatus } from "@/app/lib/global/orderTypes";

/*
  The coupons of a store (specs/001-remaining-screens/data-model.md, Coupon;
  build notes 20). The status is never part of the record: couponStatus()
  works it out from the server's `now`, as the API does for its own `status`.
*/

export type CouponDiscount =
  /** In hundredths of a percent: 1000 is 10%. */
  | { type: "percentage"; percent_bps: number; amount_cents: null }
  | { type: "fixed"; amount_cents: number; percent_bps: null };

export type Coupon = CouponDiscount & {
  id: string;
  code: string;
  min_subtotal_cents: number | null;
  /** The first moment of the start day, in UTC. */
  starts_at: string | null;
  /** The last moment of the end day, in UTC, so the whole day counts. */
  expires_at: string | null;
  usage_limit: number | null;
  /** The orders that hold the coupon; an expired order gives its use back. */
  used_count: number;
  is_active: boolean;
};

/** What an example cart depends on. */
export type CouponRules = CouponDiscount & Pick<Coupon, "min_subtotal_cents">;

/** What the seller can change, also after the first use. */
export type CouponSettings = CouponRules &
  Pick<Coupon, "starts_at" | "expires_at" | "usage_limit" | "is_active">;

/** In the order of "Your 6 coupons". */
export const couponStatuses = ["active", "scheduled", "limit_reached", "expired", "off"] as const;
export type CouponStatus = (typeof couponStatuses)[number];

/** The newest order with any coupon that didn't expire. */
export type CouponLastUse = {
  coupon: Coupon;
  order_number: string;
  placed_at: string;
  customer_name: string;
  discount_cents: number;
  items: Pick<ShopperOrderItem, "id" | "product_name" | "image" | "icon">[];
};

/** What a coupon does at checkout: in its last order, or in a cart made from the store's products. */
export type CouponPreview = { coupon: Coupon } & (
  | { kind: "order" | "example"; totals: OrderTotals }
  | { kind: "no_products" }
  | { kind: "below_minimum"; min_subtotal_cents: number }
);

/** The amounts above the total. */
export type CouponTotalLine = Exclude<keyof OrderTotals, "grand_total_cents">;

export type CouponExampleItem = Pick<
  ShopperOrderItem,
  "id" | "product_name" | "variant_title" | "qty" | "line_total_cents" | "image" | "icon"
>;

export type CouponReceipt = {
  totals: OrderTotals;
  items_after_discount_cents: number;
  vendor_share_cents: number;
};

/** One cart, without and with the coupon (build notes 20). */
export type CouponCartExample = {
  kind: "cart";
  /** Null for a cart made from the store's products. */
  order_number: string | null;
  items: CouponExampleItem[];
  without: CouponReceipt;
  with: CouponReceipt;
  /** "lost": the discount takes the items below the free shipping limit. */
  shipping: "lost" | "charged" | "free";
  /** What the customer pays with the coupon minus without it. */
  difference_cents: number;
};

/** The example on the coupon form. */
export type CouponExample =
  | CouponCartExample
  /** The last order with the coupon is below a minimum that was raised later. */
  | {
      kind: "order_below_minimum";
      order_number: string;
      items: CouponExampleItem[];
      subtotal_cents: number;
      min_subtotal_cents: number;
    }
  | { kind: "no_products" }
  | { kind: "below_minimum"; min_subtotal_cents: number };

/** What the coupon form starts from. */
export type CouponFormData = {
  /** Null for a new coupon. */
  coupon: Coupon | null;
  /** When the newest order with the coupon was placed. */
  last_used_at: string | null;
  /** The moment the status is worked out for. */
  now: string;
  /** The store the page shows: its changes name it. */
  store_id: number;
  store_status: StoreStatus;
  /** The example cart; for a new coupon, the default 10% one. */
  example: CouponExample | null;
  /** The store's address, for suggesting a coupon code. */
  store_slug: string;
};

export type VendorCouponList = Paginated<Coupon> & {
  /** The moment the statuses are worked out for. */
  now: string;
  store: StoreRef;
  /** Over all coupons of the store, whatever the page. */
  counts: Record<CouponStatus, number>;
  /** Every coupon of the store, whatever the filter and the page. */
  total_all: number;
  last_use: CouponLastUse | null;
  newest_active: Coupon | null;
  /** Null only when the store has no coupons. */
  preview: CouponPreview | null;
};
