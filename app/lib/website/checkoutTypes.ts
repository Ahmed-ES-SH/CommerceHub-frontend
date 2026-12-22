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

/** What the saved bag of one store costs now. It prices the whole saved quantity of each line. */
export type CheckoutQuote = {
  store: { slug: string; name: string };
  items: CartItem[];
  totals: QuoteTotals;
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
