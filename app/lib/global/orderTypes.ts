import type { ImageResource, StoreCard, StoreRef } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  Order domain types (specs/001-remaining-screens/data-model.md).
  Order, payment and delivery are three independent status axes; shopper
  views omit platform fees, vendor shares, customer emails and Stripe ids.
*/

export const orderStatuses = ["pending_payment", "confirmed", "expired", "cancelled"] as const;
export type OrderStatus = (typeof orderStatuses)[number];

export const paymentStatuses = [
  "unpaid",
  "paid",
  "failed",
  "refund_pending",
  "refunded",
  "refund_failed",
] as const;
export type PaymentStatus = (typeof paymentStatuses)[number];

export const fulfillmentStatuses = ["unfulfilled", "processing", "shipped", "delivered"] as const;
export type FulfillmentStatus = (typeof fulfillmentStatuses)[number];

export const storeStatuses = ["pending", "active", "rejected", "suspended"] as const;
export type StoreStatus = (typeof storeStatuses)[number];

/** The nine transition reason codes shared by shopper, vendor and admin timelines. */
export const orderHistoryReasons = [
  "SESSION_EXPIRED",
  "ASYNC_PAYMENT_FAILED",
  "CUSTOMER_ABANDONED",
  "STORE_SUSPENDED",
  "CUSTOMER_CANCELLED",
  "VENDOR_CANCELLED",
  "ADMIN_CANCELLED",
  "AMOUNT_MISMATCH",
  "ORDER_NOT_PAYABLE",
] as const;
export type OrderHistoryReason = (typeof orderHistoryReasons)[number];

export const orderActorTypes = ["customer", "vendor", "admin", "system", "stripe"] as const;
export type OrderActorType = (typeof orderActorTypes)[number];

export type OrderTotals = {
  subtotal_cents: number;
  discount_cents: number;
  shipping_cents: number;
  tax_cents: number;
  grand_total_cents: number;
};

export type ShippingAddress = {
  recipient_name: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  phone?: string;
};

export type OrderHistoryEntry = (
  | { axis: "order"; from: OrderStatus | null; to: OrderStatus }
  | { axis: "payment"; from: PaymentStatus | null; to: PaymentStatus }
  | { axis: "delivery"; from: FulfillmentStatus | null; to: FulfillmentStatus }
) & {
  actor_type: OrderActorType;
  actor_name?: string;
  reason: OrderHistoryReason | null;
  at: string;
};

export type ShopperOrderItem = {
  id: string;
  product_id: string;
  product_slug: string;
  product_name: string;
  variant_id: string;
  variant_title: string;
  unit_price_cents: number;
  qty: number;
  line_total_cents: number;
  icon: ProductIconName;
  image: ImageResource | null;
};

export type VendorOrderItem = ShopperOrderItem & {
  sku: string;
};

export type AdminOrderItem = VendorOrderItem;

export type OrderStoreRef = StoreRef & {
  status: StoreStatus;
};

export type AdminOrderStore = OrderStoreRef & {
  id: string;
  initials: string;
  owner_name: string;
};

export type OrderCustomerSummary = {
  id: string;
  name: string;
};

export type AdminOrderCustomer = OrderCustomerSummary & {
  email: string;
};

export const orderAlertTypes = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
] as const;
export type OrderAlertType = (typeof orderAlertTypes)[number];

export const refundFailureReasons = [
  "declined",
  "expired_or_canceled_card",
  "lost_or_stolen_card",
  "insufficient_funds",
  "charge_for_pending_refund_disputed",
  "merchant_request",
  "unknown",
] as const;
export type RefundFailureReason = (typeof refundFailureReasons)[number];

export type LinkedPaymentEvent = {
  id: string;
  stripe_event_type: string;
  amount_cents: number;
  failure_reason?: RefundFailureReason;
  occurred_at: string;
};

export type OrderLinkedAlert = {
  id: string;
  type: OrderAlertType;
  state: "open" | "resolved";
  reason?: RefundFailureReason;
  created_at: string;
  resolved_by?: string;
  resolved_at?: string;
  resolution_note?: string;
};

type OrderBase = {
  id: string;
  number: string;
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  totals: OrderTotals;
  coupon_code: string | null;
  shipping_address: ShippingAddress;
  reserved_until: string | null;
  placed_at: string;
  paid_at: string | null;
  refunded_at: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  history: OrderHistoryEntry[];
};

/** Shopper view: omits platform fee, seller share, customer email and Stripe ids. */
export type ShopperOrder = OrderBase & {
  store: OrderStoreRef & {
    hero_image: StoreCard["hero_image"] | null;
    logo: StoreCard["logo"];
    category: StoreCard["category"] | null;
  };
  items: ShopperOrderItem[];
};

export type VendorOrder = OrderBase & {
  customer: OrderCustomerSummary;
  /** The amount the platform fee is taken from: the subtotal after the discount. */
  fee_base_cents: number;
  platform_fee_cents: number;
  vendor_share_cents: number;
  reversed_share_cents: number | null;
  available_at: string | null;
  restocked_at: string | null;
  items: VendorOrderItem[];
};

export type AdminOrder = OrderBase & {
  store: AdminOrderStore;
  customer: AdminOrderCustomer;
  platform_fee_cents: number;
  vendor_share_cents: number;
  reversed_share_cents: number | null;
  paid_amount_cents: number | null;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  stripe_refund_id: string | null;
  payment_event: LinkedPaymentEvent | null;
  linked_alert: OrderLinkedAlert | null;
  available_at: string | null;
  restocked_at: string | null;
  items: AdminOrderItem[];
};
