import type { AdminPayout, AdminStore, AdminStoreLook } from "@/app/lib/dashboard/adminTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

/** What a store's tile, name and link need, without its owner. */
export type AdminPayoutStore = Pick<AdminStore, "id" | "slug" | "name"> & AdminStoreLook;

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

/** `recorded_by` is null when that admin's account is gone. */
export type AdminPayoutRow = Omit<AdminPayout, "store"> & {
  store: AdminPayoutStore;
  /** The viewer may not read `reference` and `note`, which are null then, written or not. */
  is_hidden: boolean;
};

export type AdminPayoutTotals = {
  /** The balances above zero, added together: one store's debt is never taken from another store. */
  ready_to_pay_out_cents: number;
  payable_store_count: number;
  pending_cents: number;
  paid_out_cents: number;
};

/** The money of every store and one page of the recorded payouts, newest first. */
export type AdminPayoutsAnswer = Paginated<AdminPayoutRow> & {
  /** Highest available balance first. */
  balances: AdminPayoutBalance[];
  totals: AdminPayoutTotals;
  /** The store of the address; null without a filter, and when no store has that web address. */
  filter_store: AdminPayoutStore | null;
};

/** `ok: false` when a read failed, so the page never shows totals it doesn't know. */
export type AdminPayoutsLoad = { ok: true; answer: AdminPayoutsAnswer } | { ok: false };

/** A payout that passed the form's checks and waits for the admin's answer. */
export type AdminPayoutDraft = Pick<AdminPayout, "amount_cents" | "reference" | "note"> & {
  /** The store and its balance as the admin saw them. */
  balance: AdminPayoutBalance;
};
