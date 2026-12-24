import type { ImageResource, StoreCard, StoreRef } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  Order domain types: what the shopper's, the seller's and the admin's pages
  get after the API's answers are mapped. Order, payment and delivery are three
  independent statuses. The shopper's types hold no platform fee, seller share,
  email or name of a person.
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

/** Why a status changed, as the API names it. */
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

/** A shopper is never told that a store was suspended, only that it became unavailable. */
export type ShopperHistoryReason = Exclude<OrderHistoryReason, "STORE_SUSPENDED"> | "STORE_UNAVAILABLE";

export const orderActorTypes = ["customer", "vendor", "admin", "system", "stripe"] as const;
export type OrderActorType = (typeof orderActorTypes)[number];

/** Where an order stands. */
export type OrderStanding = {
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
};

export type OrderTotals = {
  subtotal_cents: number;
  discount_cents: number;
  shipping_cents: number;
  tax_cents: number;
  grand_total_cents: number;
};

/** A part is null when it was not given, or when this viewer may not see it (demo logins). */
export type ShippingAddress = {
  recipient_name: string;
  line1: string | null;
  line2: string | null;
  city: string;
  state: string | null;
  postal_code: string | null;
  country: string;
  phone: string | null;
};

/** One change of one status, before it has its place in the history. */
export type OrderHistoryChange<Reason = OrderHistoryReason> = (
  | { axis: "order"; from: OrderStatus | null; to: OrderStatus }
  | { axis: "payment"; from: PaymentStatus | null; to: PaymentStatus }
  | { axis: "delivery"; from: FulfillmentStatus | null; to: FulfillmentStatus }
) & {
  actor_type: OrderActorType;
  /** Sent to the admin only, and null when there is no such account. */
  actor_name?: string | null;
  reason: Reason | null;
  at: string;
};

export type OrderHistoryEntry<Reason = OrderHistoryReason> = OrderHistoryChange<Reason> & {
  /** A later change has a higher id. */
  id: number;
  /** The same for the entries that one change wrote. */
  save_id: number;
};

export type ShopperHistoryEntry = OrderHistoryEntry<ShopperHistoryReason>;

/** The Stripe event behind a change. `type` is Stripe's own name, which can be any text. */
export type OrderPaymentEvent = {
  type: string;
  amount_cents: number | null;
  occurred_at: string;
};

export type AdminOrderHistoryEntry = OrderHistoryEntry & { payment_event: OrderPaymentEvent | null };

export type OrderImage = Pick<ImageResource, "url" | "alt_text">;

export type ShopperOrderItem = {
  /** The variant's id, which is unique within an order. */
  id: string;
  product_id: string;
  product_slug: string;
  product_name: string;
  variant_id: string;
  variant_title: string;
  unit_price_cents: number;
  qty: number;
  line_total_cents: number;
  /** Drawn where the product has no photo; the API sends none. */
  icon: ProductIconName;
  image: OrderImage | null;
};

export type VendorOrderItem = ShopperOrderItem & {
  sku: string;
};

export type AdminOrderItem = VendorOrderItem;

export type ShopperOrderStore = StoreRef & {
  id: string;
  /** Whether the store can sell now. The shopper is never told why it can't. */
  is_available: boolean;
  logo: StoreCard["logo"];
};

/** The store on a row of the admin's list. */
export type AdminOrderStoreSummary = StoreRef & {
  id: string;
  initials: string;
  logo: StoreCard["logo"];
};

export type AdminOrderStore = AdminOrderStoreSummary & {
  status: StoreStatus;
  owner_name: string;
};

export type AdminOrderCustomer = {
  id: string;
  name: string;
  email: string;
  /** The name and the email are hidden from this viewer. */
  is_hidden: boolean;
};

export const orderAlertTypes = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
] as const;
export type OrderAlertType = (typeof orderAlertTypes)[number];

/** Stripe's reasons, and `failed` or `canceled` when it gave none. */
export const refundFailureReasons = [
  "declined",
  "expired_or_canceled_card",
  "lost_or_stolen_card",
  "insufficient_funds",
  "charge_for_pending_refund_disputed",
  "merchant_request",
  "failed",
  "canceled",
  "unknown",
] as const;
export type RefundFailureReason = (typeof refundFailureReasons)[number];

export type OrderAlert = {
  id: string;
  type: OrderAlertType;
  state: "open" | "resolved";
  order_number: string | null;
  store: { id: string; name: string } | null;
  created_at: string;
  resolved_at: string | null;
  /** Null while open, and when the account no longer exists. */
  resolved_by: string | null;
  resolution_note: string | null;
};

/** What resolving an alert changes. */
export type AlertResolution = Pick<OrderAlert, "state" | "resolved_at" | "resolved_by" | "resolution_note">;

/** What every view knows of an order, a row of a list too. */
type OrderHeader = OrderStanding & {
  /** The API names an order by its number only, so this is what a list keys its rows by. */
  id: string;
  number: string;
  placed_at: string;
};

type OrderBase<Entry> = OrderHeader & {
  totals: OrderTotals;
  coupon_code: string | null;
  shipping_address: ShippingAddress;
  paid_at: string | null;
  /** Stays after a refund that the bank returned, so show it only while the payment is `refunded`. */
  refunded_at: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  /** Oldest first. */
  history: Entry[];
};

/** A row of My orders. A whole ShopperOrder is one too. */
export type ShopperOrderSummary = OrderHeader & {
  store: ShopperOrderStore;
  items: ShopperOrderItem[];
  totals: Pick<OrderTotals, "grand_total_cents">;
  /** When the time to pay ends or ended; show it only while the order waits for payment. */
  reserved_until: string | null;
  /** The order's own payment page, while it can still be paid. */
  checkout_url: string | null;
};

export type ShopperOrder = OrderBase<ShopperHistoryEntry> & Omit<ShopperOrderSummary, "totals">;

/** The money of an order as the seller and the admin see it. */
type OrderEarnings = {
  /** The amount the platform fee is taken from: the subtotal after the discount. */
  fee_base_cents: number;
  platform_fee_cents: number;
  vendor_share_cents: number;
  available_at: string | null;
  reversed_share_cents: number | null;
  reversed_at: string | null;
  restocked_at: string | null;
};

export type VendorOrder = OrderBase<OrderHistoryEntry> &
  OrderEarnings & {
    customer: { name: string };
    /** The store's orders placed just after and just before this one. */
    newer_number: string | null;
    older_number: string | null;
    items: VendorOrderItem[];
  };

export type AdminOrder = OrderBase<AdminOrderHistoryEntry> &
  OrderEarnings & {
    store: AdminOrderStore;
    customer: AdminOrderCustomer;
    expired_at: string | null;
    cancelled_at: string | null;
    paid_amount_cents: number | null;
    refund_failure_reason: RefundFailureReason | null;
    /** Open and resolved, oldest first. */
    alerts: OrderAlert[];
    items: AdminOrderItem[];
  };
