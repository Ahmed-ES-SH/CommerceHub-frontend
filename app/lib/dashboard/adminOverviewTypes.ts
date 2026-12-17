import type { AdminAlert, AdminStorePicture } from "@/app/lib/dashboard/adminTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/** The panels of the Overview that load, and fail, on their own. */
export type AdminOverviewPart = "waiting" | "alerts" | "sales" | "topStores";

export type AdminOverviewAlert = Omit<AdminAlert, "customer" | "store"> & {
  customer_name: string;
  store: AdminAlert["store"] & AdminStorePicture;
};

export type AdminOverviewAlerts = {
  open_count: number;
  /** The three most important open alerts: oldest failed refund first, then Alerts-page order. */
  alerts: AdminOverviewAlert[];
};

/** The money of all stores since the first order. Commission, payouts and balances add up to the sales volume. */
export type AdminSales = {
  sales_volume_cents: number;
  commission_cents: number;
  paid_out_cents: number;
  payout_count: number;
  /** Available and pending together; below zero when the stores owe more than they have. */
  store_balance_cents: number;
  orders_total: number;
  active_stores: number;
};

export type AdminTopStore = Pick<
  StoreCard,
  "id" | "slug" | "name" | "initials" | "status" | "theme" | "hero_image" | "logo" | "category"
> & {
  sales_volume_cents: number;
  commission_cents: number;
};
