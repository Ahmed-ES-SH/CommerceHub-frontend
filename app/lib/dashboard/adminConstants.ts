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
  orders: 20,
  payouts: 20,
  users: 20,
} as const;

/** The longest web address of a store that the API takes, as a list's Store filter. */
export const STORE_ADDRESS_MAX_LENGTH = 100;

/** The longest reference and note of a payout that the API takes. */
export const PAYOUT_REFERENCE_MAX_LENGTH = 100;
export const PAYOUT_NOTE_MAX_LENGTH = 2000;

/** The heading of "Store balances": it names the list and takes the focus when the popup's opener is gone. */
export const PAYOUTS_BALANCES_TITLE_ID = "payouts-balances-title";

/** A sample answer needs a name for the acting admin; the API reads it from the session. */
export const SAMPLE_ADMIN_NAME = "Sara Nabil";
