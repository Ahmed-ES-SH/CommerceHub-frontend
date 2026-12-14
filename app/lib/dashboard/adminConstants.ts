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

