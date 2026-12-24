/** The number of orders in the toolbar of the admin's and the seller's list; each page has one list. */
export const ORDERS_COUNT_ID = "orders-count";

/* "Clear filters" goes away once it has worked, so the number of orders takes the focus. */
export function focusOrdersCount(): void {
  document.getElementById(ORDERS_COUNT_ID)?.focus();
}
