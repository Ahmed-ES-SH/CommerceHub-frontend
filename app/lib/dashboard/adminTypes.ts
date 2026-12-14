import type { AdminOrder, OrderAlertType, StoreStatus } from "@/app/lib/global/orderTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { VendorBalance, VendorPayout } from "@/app/lib/dashboard/vendorTypes";

export type AdminScenario =
  | "normal"
  | "demo"
  | "empty"
  | "no-alerts"
  | "no-resolved"
  | "no-payouts"
  | "negative"
  | "resolve-failed";

export type AdminAddress = Record<string, string | string[] | undefined>;

export type AdminStore = StoreCard & {
  owner: { id: string; name: string; email: string };
  status_history: AdminStoreHistory[];
  rejection_reason: string | null;
  balance: AdminStoreBalance;
  ever_approved: boolean;
  last_submitted_at: string;
};

export type AdminStoreRecord = Omit<AdminStore, "balance">;

/*
  What the Stores list shows of a store. It carries no email and no history
  entry with a person in it, so a client module can receive it as it is.
*/
export type AdminStoreRow = Pick<
  AdminStore,
  "id" | "slug" | "name" | "initials" | "status" | "description" | "theme" | "last_submitted_at"
> & {
  owner_name: string;
  /** True when the store was rejected before and the seller sent it again. */
  sent_again: boolean;
  /** The newest entry of the status history; null when there is none. */
  last_change: { action: AdminStoreHistory["action"]; at: string } | null;
};

export type AdminStoreCounts = Record<"all" | AdminStore["status"], number>;

export type AdminStoreHistory = {
  id: string;
  action: "submitted" | "resubmitted" | "approved" | "rejected" | "suspended" | "reactivated";
  actor: string;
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
  refund_pending: boolean | null;
  created_at: string;
  resolved_by: string | null;
  resolved_at: string | null;
  resolution_note: string | null;
};

export type AdminOrderRow = Pick<
  AdminOrder,
  "id" | "number" | "status" | "payment_status" | "fulfillment_status" | "placed_at" | "totals"
> & {
  store: AdminOrder["store"];
  customer: AdminOrder["customer"];
  item_count: number;
};

export type AdminPayout = VendorPayout & {
  store: { id: string; slug: string; name: string; status: StoreStatus };
  recorded_by: string | null;
};

export type AdminStoreMoney = {
  store: Pick<AdminStore, "id" | "slug" | "name" | "status">;
  balance: AdminStoreBalance;
  payouts: AdminPayout[];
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
  children: AdminCategory[];
};

export type AdminCounts = {
  stores_total: number;
  stores_pending: number;
  alerts_open: number;
  orders_total: number;
  users_total: number;
};
