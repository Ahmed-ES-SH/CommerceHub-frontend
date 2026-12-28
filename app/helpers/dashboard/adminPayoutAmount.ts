import { parseMoneyCents } from "@/app/helpers/global/moneyInput";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";

export type PayoutAmountProblem = "notAboveZero" | "unreadable";

/**
  The typed amount in whole cents, read from the text without fractions, or
  what is wrong with it. A leading "$" is allowed.
*/
export function readPayoutAmount(typed: string): number | PayoutAmountProblem {
  const text = typed.trim().replace(/^\$/, "");
  if (!/\d/.test(text) || /^[-−]/.test(text)) return "notAboveZero";
  const cents = parseMoneyCents(text);
  if (cents === null) return "unreadable";
  return cents > 0 ? cents : "notAboveZero";
}

export function canBePaid(balance: Pick<AdminPayoutBalance, "available_cents">): boolean {
  return balance.available_cents > 0;
}

export function leftAfterPayout(availableCents: number, amountCents: number): number {
  return availableCents - amountCents;
}

/** What the receipt shows while the admin types; null until the store can be paid that amount. */
export function payoutPreview(typed: string, availableCents: number) {
  const amount = readPayoutAmount(typed);
  if (typeof amount !== "number" || amount > availableCents) return null;
  return { amount_cents: amount, left_cents: leftAfterPayout(availableCents, amount) };
}
