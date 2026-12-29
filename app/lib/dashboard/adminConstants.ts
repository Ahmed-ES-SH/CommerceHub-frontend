export const ADMIN_PAGE_SIZES = {
  alerts: 20,
  stores: 20,
  orders: 20,
  payouts: 20,
  users: 20,
} as const;

/** The longest web address of a store that the API takes, as a list's Store filter. */
export const STORE_ADDRESS_MAX_LENGTH = 100;

/** The longest search that the admin's user list takes. */
export const USER_SEARCH_MAX_LENGTH = 100;

/** The longest product name that the admin's product search takes. */
export const PRODUCT_SEARCH_MAX_LENGTH = 100;

/** The longest reference and note of a payout that the API takes. */
export const PAYOUT_REFERENCE_MAX_LENGTH = 100;
export const PAYOUT_NOTE_MAX_LENGTH = 2000;

/** The heading of "Store balances": it names the list and takes the focus when the popup's opener is gone. */
export const PAYOUTS_BALANCES_TITLE_ID = "payouts-balances-title";
