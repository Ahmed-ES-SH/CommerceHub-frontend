import { parseMoneyCents } from "@/app/helpers/global/moneyInput";
import type { CouponRules } from "@/app/lib/dashboard/couponTypes";

/*
  Reads the typed text of the coupon form. The schema, the hints and the
  example cart all ask these functions, so they agree on what is valid.
*/

export const MAX_PERCENT_BPS = 10000;
/* The most the API takes (contracts/vendor.md, Adding a coupon). */
export const MAX_COUPON_CENTS = 10_000_000_000;
export const MAX_USAGE_LIMIT = 1_000_000;

/** Capitals and no spaces, also for a pasted code (build notes 20). */
export function cleanCouponCode(text: string): string {
  return text.replace(/\s/g, "").toUpperCase();
}

/**
  Hundredths of a percent, or null when it is no percentage from 0.01 to 100.
  Two decimals read like dollars and cents, without a float. A comma is refused,
  because "1,5" must not become 15.
*/
export function readPercentBps(text: string): number | null {
  const hundredths = text.includes(",") ? null : parseMoneyCents(text);
  return hundredths !== null && hundredths >= 1 && hundredths <= MAX_PERCENT_BPS ? hundredths : null;
}

/** MoneyField sends null for an empty field and NaN for text that is no amount. */
export function isAmountAboveZero(cents: number | null): cents is number {
  return cents !== null && cents > 0;
}

/** Null is no limit; NaN is text that is no whole number from 1. */
export function readUsageLimit(text: string): number | null {
  const typed = text.trim();
  if (typed === "") return null;
  const limit = /^\d+$/.test(typed) ? Number(typed) : Number.NaN;
  return Number.isSafeInteger(limit) && limit >= 1 ? limit : Number.NaN;
}

const COUPON_CODE_MAX = 40;

/** A code to offer for a new coupon: the store's last slug word and the percentage, both valid characters. */
export function suggestCouponCode(storeSlug: string, rules: CouponRules | null): string {
  const word = storeSlug.split("-").filter(Boolean).at(-1)?.replace(/[^a-z0-9]/gi, "").toUpperCase();
  const stem = word || "SAVE";
  const suffix =
    rules?.type === "percentage"
      ? String(Math.max(1, Math.round(rules.percent_bps / 100)))
      : "10";
  return `${stem.slice(0, COUPON_CODE_MAX - suffix.length)}${suffix}`;
}
