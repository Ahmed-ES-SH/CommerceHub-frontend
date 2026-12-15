import type { AdminAlert, AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import type { ImageResource, StoreCard } from "@/app/lib/global/catalogTypes";

/** The panels of the Overview that load, and fail, on their own. */
export type AdminOverviewPart = "waiting" | "alerts" | "sales" | "topStores";

export type AdminOverviewAlerts = {
  open_count: number;
  type_counts: Record<AdminAlert["type"], number>;
  /** The oldest open refund that failed; null when there is none. */
  most_urgent:
    | (Pick<AdminAlert, "order_number" | "amount_cents"> & { customer_name: string; store: AdminOrderStoreTile })
    | null;
};

/** The money of all stores since the first order. Commission, payouts and balances add up to the sales volume. */
export type AdminSales = {
  sales_volume_cents: number;
  commission_cents: number;
  paid_out_cents: number;
  payout_count: number;
  /** Available and pending together; below zero when the stores owe more than they have. */
  store_balance_cents: number;
};

export type AdminTopStore = Pick<StoreCard, "id" | "slug" | "name" | "initials" | "status" | "theme"> & {
  photo: ImageResource | null;
  sales_volume_cents: number;
  commission_cents: number;
};
