/*
  The numbers the vendor dashboard's pages share: the low stock limit, the
  length of its lists and the worked example of one sale.
*/

/** A variant with this many left or fewer is low stock (design, Products page). */
export const LOW_STOCK_MAX = 5;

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
