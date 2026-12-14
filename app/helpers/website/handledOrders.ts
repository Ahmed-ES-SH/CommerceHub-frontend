const STORAGE_KEY = "commercehub.handled-orders.v1";

/*
  The orders this browser has already handled. A paid order empties its shop's
  bag once, so opening the page of an old paid order again must not empty a
  bag the shopper has filled since.

  SWAP POINT: the server knows which orders were paid for; this list only
  stands in for the browser, which has to know before the server answers.
*/

function readHandledOrders(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((number): number is string => typeof number === "string");
  } catch {
    return [];
  }
}

/** Keeps the list of handled orders. Blocked storage leaves the list as it was. */
function writeHandledOrders(orders: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Private mode or a full quota: the order is handled for this page load.
  }
}

/**
 * True the first time this browser sees the order number, and it remembers
 * the number afterwards. When the browser cannot keep the list, the order is
 * handled for this page load only.
 */
export function claimOrderOnce(orderNumber: string): boolean {
  const handledNumbers = readHandledOrders();
  if (handledNumbers.includes(orderNumber)) return false;
  writeHandledOrders([...handledNumbers, orderNumber]);
  return true;
}

/**
 * Forgets an order, so the next time it is handled it counts as handled
 * again. A checkout that starts a new order uses this: the sample answers
 * with the same number every time, and the second purchase of the same store
 * has to empty its own bag.
 */
export function forgetOrder(orderNumber: string): void {
  writeHandledOrders(readHandledOrders().filter((number) => number !== orderNumber));
}
