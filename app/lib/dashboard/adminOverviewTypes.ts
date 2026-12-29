import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrderStoreSummary, StoreStatus } from "@/app/lib/global/orderTypes";

/** The panels of the Overview that load, and fail, on their own. */
export type AdminOverviewPart = "waiting" | "alerts" | "sales" | "topStores";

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

export type AdminOverviewAlertsLoad =
  | {
      ok: true;
      open_count: number;
      /** At most three, the most urgent first. */
      alerts: AdminAlertRow[];
    }
  | { ok: false };

export type PlatformTopStore = AdminOrderStoreSummary & {
  status: StoreStatus;
  sales_volume_cents: number;
  commission_cents: number;
};

export type PlatformStats = {
  sales: AdminSales;
  /** At most five, the highest sales volume first. */
  top_stores: PlatformTopStore[];
};

export type PlatformStatsLoad = { ok: true; stats: PlatformStats } | { ok: false };
