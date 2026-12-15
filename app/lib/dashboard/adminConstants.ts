import type { AdminScenario, AdminStoreBalance } from "@/app/lib/dashboard/adminTypes";

export const ADMIN_MOCK_SCENARIO_NAMES = [
  "normal",
  "demo",
  "empty",
  "no-alerts",
  "no-resolved",
  "no-payouts",
  "negative",
  "failed",
  "loading",
  "resolve-failed",
  "save-failed",
  "store-changed",
  "status-changed",
  "order-changed",
  "balance-changed",
  "no-waiting",
  "many-waiting",
  "no-failed-refund",
  "no-sales",
  "few-sales",
  "negative-total",
  "no-nominations",
  "one-nomination",
  "many-nominations",
  "nothing-featured",
  "many-featured",
  "hidden-featured",
  "already-decided",
  "waiting-failed",
  "alerts-failed",
  "sales-failed",
  "top-stores-failed",
] as const;

export const ADMIN_MOCK_SCENARIOS: readonly AdminScenario[] = ADMIN_MOCK_SCENARIO_NAMES.filter(
  (scenario): scenario is AdminScenario => scenario !== "failed" && scenario !== "loading",
);

export const EMPTY_ADMIN_STORE_BALANCE: AdminStoreBalance = {
  available_cents: 0,
  pending_cents: 0,
  next_available_at: null,
  next_available_cents: 0,
  paid_out_cents: 0,
};

export const ADMIN_PAGE_SIZES = {
  alerts: 20,
  stores: 20,
  orders: 10,
  payouts: 20,
  users: 10,
} as const;

/** A sample answer needs a name for the acting admin; the API reads it from the session. */
export const SAMPLE_ADMIN_NAME = "Sara Nabil";
