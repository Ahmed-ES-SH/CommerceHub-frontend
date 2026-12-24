import type { AdminOrder, OrderAlertType, PaymentStatus, StoreStatus } from "@/app/lib/global/orderTypes";
import type { ImageResource, StoreCard } from "@/app/lib/global/catalogTypes";
import type { VendorBalance, VendorPayout } from "@/app/lib/dashboard/vendorTypes";

export type AdminScenario =
  | "normal"
  | "demo"
  | "empty"
  | "no-alerts"
  | "no-resolved"
  | "no-payouts"
  | "negative"
  | "resolve-failed"
  | "save-failed"
  | "balance-changed"
  | "no-failed-refund"
  | "no-sales"
  | "few-sales"
  | "negative-total"
  | "no-nominations"
  | "one-nomination"
  | "many-nominations"
  | "nothing-featured"
  | "many-featured"
  | "hidden-featured"
  | "already-decided"
  | AdminFailedPart;

/** One part of a page fails, and the others still load. */
export type AdminFailedPart = "alerts-failed" | "sales-failed" | "top-stores-failed";

export type AdminAddress = Record<string, string | string[] | undefined>;

export type AdminStore = StoreCard & {
  owner: { id: string; name: string; email: string };
  balance: AdminStoreBalance;
  ever_approved: boolean;
};

export type AdminStoreRecord = Omit<AdminStore, "balance">;

/** What a store's picture needs: its theme, hero photo, logo and category. */
export type AdminStorePicture = Pick<AdminStore, "theme" | "hero_image" | "logo" | "category">;

/** What the picture of a real store is drawn from: the API keeps no photo and no category. */
export type AdminStoreLook = Pick<AdminStore, "theme" | "logo">;

/*
  What the Stores list shows of a store. It carries no email and no history
  entry with a person in it, so a client module can receive it as it is.
*/
export type AdminStoreRow = Pick<
  AdminStore,
  "id" | "slug" | "name" | "initials" | "status" | "description"
> &
  AdminStoreLook & {
    owner_name: string;
    last_submitted_at: string;
    /** True when the store was rejected before and the seller sent it again. */
    sent_again: boolean;
    /** The newest entry of the status history; null when there is none. */
    last_change: { action: AdminStoreHistory["action"]; at: string } | null;
  };

/* One store on Store details: only what that page shows, plus `updated_at`. */
export type AdminStoreDetails = Pick<
  AdminStore,
  | "id" | "slug" | "name" | "initials" | "status" | "description"
  | "product_count" | "ever_approved"
> &
  AdminStoreLook & {
    /** `is_hidden`: the viewer may not see this person, so the name and email are masked. */
    owner: AdminStore["owner"] & { is_hidden: boolean };
    /** Newest first. */
    status_history: AdminStoreHistory[];
    balance: Pick<AdminStoreBalance, "available_cents" | "pending_cents" | "paid_out_cents">;
    order_count: number;
    subscriber_count: number;
    /** Up to three product photos for the shop window; empty when there are no products. */
    window_photos: ImageResource[];
    /** Sent back unchanged with approve and reject, so nobody decides on a text they didn't read. */
    updated_at: string;
  };

export type AdminStoreCounts = Record<"all" | AdminStore["status"], number>;

export type AdminStoreHistory = {
  id: string;
  action: "submitted" | "resubmitted" | "approved" | "rejected" | "suspended" | "reactivated";
  /** `name` is null for the system, and for an account that no longer exists. */
  actor: { kind: "vendor" | "admin" | "system"; name: string | null };
  at: string;
  reason: string | null;
};

export type AdminStoreBalance = VendorBalance & {
  paid_out_cents: number;
};

export type AdminAlert = {
  id: string;
  type: OrderAlertType;
  state: "open" | "resolved";
  order_number: string | null;
  store: { id: string; slug: string; name: string };
  customer: { id: string; name: string; email: string };
  amount_cents: number | null;
  order_total_cents: number | null;
  late_by_minutes: number | null;
  /** The payment status of the order; null when the alert has no order. */
  payment_status: PaymentStatus | null;
  created_at: string;
  resolved_by: string | null;
  resolved_at: string | null;
  resolution_note: string | null;
};

/** What a store's tile and name need, without its owner. */
export type AdminOrderStoreTile = Pick<AdminOrder["store"], "slug" | "name"> &
  AdminStoreLook &
  Partial<AdminStorePicture>;

/** The product whose photo stands for the whole order. */
export type AdminOrderFirstItem = Pick<AdminOrder["items"][number], "product_name" | "icon" | "image">;

/** What the Orders list shows of an order. It carries no email and no seller's name. */
export type AdminOrderRow = Pick<
  AdminOrder,
  | "id"
  | "number"
  | "status"
  | "payment_status"
  | "fulfillment_status"
  | "placed_at"
  | "paid_at"
> & {
  store: AdminOrderStoreTile;
  customer_name: string;
  total_cents: number;
  item_count: number;
  first_item: AdminOrderFirstItem;
};

/** The order of an open "Refund failed" alert, as the panel above the Orders list shows it. */
export type AdminFailedRefund = {
  order_number: string;
  /** `refund_pending` while the request to Stripe keeps failing; `refunded` once a later one worked. */
  payment_status: PaymentStatus;
  customer_name: string;
  amount_cents: number | null;
  alerted_at: string;
  store: AdminOrderStoreTile;
  first_item: AdminOrderFirstItem;
};

export type AdminPayout = VendorPayout & {
  store: { id: string; slug: string; name: string; status: StoreStatus };
  recorded_by: string | null;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  joined_at: string;
  is_demo: boolean;
  demo_role: "customer" | "vendor" | "admin" | null;
  is_platform_admin: boolean;
  store: { id: string; slug: string; name: string } | null;
};

export type AdminCategory = {
  id: string;
  slug: string;
  name: string;
  name_ar: string;
  parent_id: string | null;
  is_active: boolean;
  product_count: number;
  /** Any product uses it, even one that isn't on sale. */
  has_products: boolean;
  children: AdminCategory[];
};
