/*
  The paid sample order of each store, and nothing else: the checkout runs in
  the browser, so this map carries no customer data. Every number is a
  confirmed, paid order of that store in app/lib/global/mockData/orders, with
  that store's own products in it.

  SWAP POINT: replace with the order number POST /checkout/{storeSlug}
  returns.
*/
const PAID_ORDER_BY_STORE: Record<string, string> = {
  "copper-kettle": "CH-000123",
  "northwind-knits": "CH-000116",
  "salt-lane-tea": "CH-000103",
  "paper-and-pine": "CH-000125",
  "byte-bazaar": "CH-000124",
  "moss-and-mortar": "CH-000115",
};

/** The sample order a checkout answers with, so the payment page finds it. */
export function samplePaidOrderNumber(storeSlug: string): string | null {
  return PAID_ORDER_BY_STORE[storeSlug] ?? null;
}
