import type { AdminPayout, AdminStore, AdminStorePicture } from "@/app/lib/dashboard/adminTypes";

/** What a store's tile, name and link need, without its owner. */
export type AdminPayoutStore = Pick<AdminStore, "id" | "slug" | "name"> & AdminStorePicture;

/** One store with at least one sale, and its money. It carries no email. */
export type AdminPayoutBalance = {
  store: AdminPayoutStore & Pick<AdminStore, "status">;
  owner_name: string;
  /** Can be below zero. */
  available_cents: number;
  pending_cents: number;
  paid_out_cents: number;
  last_payout_at: string | null;
};

export type AdminPayoutRow = Omit<AdminPayout, "store"> & { store: AdminPayoutStore };

export type AdminPayoutTotals = {
  /** The balances above zero, added together: one store's debt is never taken from another store. */
  ready_to_pay_out_cents: number;
  payable_store_count: number;
  pending_cents: number;
  paid_out_cents: number;
};

export type AdminPayoutBooks = {
  /** Highest available balance first. */
  balances: AdminPayoutBalance[];
  totals: AdminPayoutTotals;
};

/** The books, and the payouts that were recorded since the page was loaded, newest first. */
export type AdminPayoutLedger = AdminPayoutBooks & { recorded: AdminPayoutRow[] };

/** A payout that passed the form's checks and waits for the admin's answer. */
export type AdminPayoutDraft = Pick<AdminPayout, "amount_cents" | "reference" | "note"> & {
  /** The store and its balance as the admin saw them. */
  balance: AdminPayoutBalance;
};
