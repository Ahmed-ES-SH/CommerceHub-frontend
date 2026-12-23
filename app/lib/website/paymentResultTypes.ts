import type { PaymentOutcome } from "@/app/helpers/website/paymentOutcome";
import type { CartItem } from "@/app/lib/global/cartTypes";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/* The order as the payment result page shows it. Nothing else of it leaves the server. */

export type PaymentResultItem = Pick<CartItem, "variantTitle" | "image" | "icon"> & {
  id: string;
  name: string;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
};

export type PaymentResultTotals = {
  subtotal: string;
  /** Null when there is none. */
  discount: string | null;
  /** Null when it is free. */
  shipping: string | null;
  tax: string;
  total: string;
};

/** The way to pay for an order that still waits. */
export type OpenPayment = {
  /** Stripe's payment page (checkoutUrl.ts). */
  url: string;
  /** When the time to pay ends, and the items are no longer held. */
  holdUntil: string;
  /** The time to pay that was left when the server answered. */
  msLeft: number;
};

export type PaymentResult = {
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  outcome: PaymentOutcome;
  store: StoreRef;
  items: PaymentResultItem[];
  totals: PaymentResultTotals;
  placedAt: string;
  /** The parts of the shipping address that the shopper gave and may see. */
  addressParts: string[];
  /** Null when the shopper can't pay for the order (any more), or shouldn't yet. */
  payment: OpenPayment | null;
  /** The payment arrived after the order had expired. */
  paymentCameTooLate: boolean;
};
