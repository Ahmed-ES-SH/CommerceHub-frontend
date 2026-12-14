import { parseMoneyCents } from "@/app/helpers/global/moneyInput";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";

export type PayoutAmountProblem = "notAboveZero" | "unreadable";

/** Commas may only group thousands, so "0,500" is no amount either. */
const GROUPED_DOLLARS = /^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d{1,2})?$/;

/**
  The typed amount in whole cents, read from the text without fractions, or
  what is wrong with it. "250,50" is refused, because dropping its comma
  would record $25,050.00.
*/
export function readPayoutAmount(typed: string): number | PayoutAmountProblem {
  const text = typed.trim().replace(/^\$/, "");
  if (!/\d/.test(text) || /^[-−]/.test(text)) return "notAboveZero";
  if (text.includes(",") && !GROUPED_DOLLARS.test(text)) return "unreadable";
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
