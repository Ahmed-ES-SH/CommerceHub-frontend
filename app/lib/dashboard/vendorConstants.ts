/*
  The vendor dashboard's money and stock rules (AGENTS.md, Money and money;
  data-model.md, Money of a store). The fee and the hold live in this one file,
  so the ledger and the balance cannot drift apart.
*/

/** The platform's share of each sale: 5% of the items after discounts. */
export const PLATFORM_FEE_RATE = 0.05;

/** How long a sale is held before the seller may be paid out (build notes 9). */
export const SALE_HOLD_DAYS = 7;
export const SALE_HOLD_MS = SALE_HOLD_DAYS * 24 * 60 * 60 * 1000;

/** A variant with this many left or fewer is low stock (design, Products page). */
export const LOW_STOCK_MAX = 5;

/** The sample clock: the dashboard's "now" (research R6). */
export const SAMPLE_NOW = "2026-12-12T15:30:00Z";

/** The clock of the state where every sale has cleared its hold (build notes 9). */
export const SAMPLE_NOW_NO_HOLD = "2026-12-20T15:30:00Z";

/** The clock of the state where the last sale is more than 30 days old (build notes 4). */
export const SAMPLE_NOW_NO_SALES = "2027-01-15T15:30:00Z";

/** Rows on a page of the vendor's lists (design: "Showing 1 to 10 of 16"). */
export const LIST_PER_PAGE = 10;

/** How many of the newest payouts the Balance page lists. */
export const BALANCE_PAYOUTS_SHOWN = 4;

/** The worked example of one sale on a Balance with no history yet (build notes 9). */
export const EXAMPLE_SALE = {
  order_total_cents: 11304,
  /** What the fee is taken from: the items after discounts, without tax and shipping. */
  fee_base_cents: 8600,
  platform_fee_cents: 430,
  share_cents: 10874,
} as const;
