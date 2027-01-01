import type { CartItem } from "@/app/lib/global/cartTypes";
import type { FulfillmentStatus, OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/* Checkout as the /bff/checkout and /bff/orders handlers answer it. */

export type QuoteTotals = {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  grandTotalCents: number;
};

/** The refusals that come with the coupon's terms, in the order the API checks them. */
export const couponTermsReasons = ["expired", "used", "limit", "minimum"] as const;
/** Why a code is refused (contracts/customer.md, Coupons at checkout). */
export const couponRefusalReasons = ["not_valid", ...couponTermsReasons] as const;
export type CouponRefusalReason = (typeof couponRefusalReasons)[number];

/** A refused code. The minimum is what the bag has to come to, when that is the reason. */
export type CouponRefusal = { reason: CouponRefusalReason; minSubtotalCents: number | null };

/** What the coupon takes off: the value of its type. What came off the bag is totals.discountCents. */
type QuoteCouponDiscount =
  /** In hundredths of a percent: 1000 is 10%. */
  | { type: "percentage"; percentBps: number; amountCents: null }
  | { type: "fixed"; amountCents: number; percentBps: null };

type QuoteCouponTerms = QuoteCouponDiscount & {
  /** As the API read it: trimmed, in capitals. */
  code: string;
  minSubtotalCents: number | null;
  /** The discount takes the items below the free shipping limit. */
  belowFreeShippingNotice: boolean;
};

/** What the quote says about the code that was sent. */
export type QuoteCoupon =
  | (QuoteCouponTerms & { applied: true; reason: null })
  | (QuoteCouponTerms & { applied: false; reason: (typeof couponTermsReasons)[number] })
  /** Nothing else is told about a coupon that may be hidden or not started. */
  | { code: string; applied: false; reason: "not_valid" };

export type AppliedCoupon = Extract<QuoteCoupon, { applied: true }>;

/** What the saved bag of one store costs now. It prices the whole saved quantity of each line. */
export type CheckoutQuote = {
  /** `isDemo` marks the demo store, whose orders are deleted every night. */
  store: { slug: string; name: string; isDemo: boolean };
  items: CartItem[];
  totals: QuoteTotals;
  /**
   * Null when nothing was applied: no code was sent, or the API is an older one
   * that doesn't read codes. A page that sent a code takes null as "not applied".
   */
  coupon: QuoteCoupon | null;
};

export type StartedCheckout = {
  number: string;
  /** Stripe's payment page (checkoutUrl.ts). */
  checkoutUrl: string;
  reservedUntil: string;
  /** True when this is an earlier unpaid order of the same bag, not a new one. */
  reused: boolean;
};

export type OrderState = {
  number: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
};
