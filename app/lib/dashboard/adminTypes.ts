import type {
  AdminOrder,
  AdminOrderStoreSummary,
  OrderAlertType,
  PaymentStatus,
  StoreStatus,
} from "@/app/lib/global/orderTypes";
import type { ImageResource, Paginated, StoreCard } from "@/app/lib/global/catalogTypes";
import type { VendorBalance, VendorPayout } from "@/app/lib/dashboard/vendorTypes";

export type AdminAddress = Record<string, string | string[] | undefined>;

export type AdminStore = StoreCard & {
  owner: { id: string; name: string; email: string };
  balance: AdminStoreBalance;
  ever_approved: boolean;
};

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

/** One row of the alert list. The store and the order's fields are null for an alert without them. */
export type AdminAlertRow = {
  id: string;
  type: OrderAlertType;
  state: "open" | "resolved";
  order_number: string | null;
  store: AdminOrderStoreSummary | null;
  customer_name: string | null;
  amount_cents: number | null;
  order_total_cents: number | null;
  late_by_minutes: number | null;
  payment_status: PaymentStatus | null;
  /** The refund is still pending, and no further request for it goes to Stripe. */
  is_refund_stopped: boolean;
  created_at: string;
  resolved_by: string | null;
  resolved_at: string | null;
  resolution_note: string | null;
  /** There is a note that this viewer may not read. */
  is_note_hidden: boolean;
};

export type AdminAlertsList = Paginated<AdminAlertRow> & {
  /** All alerts, whatever the filters. */
  counts: Record<AdminAlertRow["state"], number>;
  /** The alerts of the chosen state by type, whatever the type and store filters. */
  type_counts: Record<OrderAlertType, number>;
  filter_stores: Pick<AdminOrderStoreSummary, "slug" | "name">[];
  /** The oldest open failed refund. The open list without filters leaves it out of `data` and `meta.total`. */
  most_urgent: AdminAlertRow | null;
};

export type AdminAlertsLoad =
  | {
      ok: true;
      list: AdminAlertsList;
      /** The newest resolved alerts, on the open view only. Null when not read: leave the preview out. */
      resolved_recently: AdminAlertRow[] | null;
    }
  | { ok: false };

export type AdminUserRow = {
  id: string;
  name: string;
  email: string;
  joined_at: string;
  is_platform_admin: boolean;
  is_demo: boolean;
  orders_count: number;
  store: AdminOrderStoreSummary | null;
};

export type AdminUsersList = Paginated<AdminUserRow> & {
  /** The users that match the search, in all and by role. The roles overlap. */
  counts: Record<"all" | "shopper" | "owner" | "admin", number>;
  /** Real people's names and emails are hidden from this viewer. */
  hides_people: boolean;
};

export type AdminUsersLoad = { ok: true; list: AdminUsersList } | { ok: false };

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
