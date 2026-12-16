const STORAGE_KEY = "commercehub.started-orders.v1";

export type StartedOrderLine = { variantId: string; qty: number };

/** What a checkout took from the bag, kept until its payment result reads it. */
export type StartedOrder = {
  orderNumber: string;
  storeSlug: string;
  lines: StartedOrderLine[];
};

/*
  The orders this browser started, and the lines each one bought. The payment
  result takes those lines from the bag once, so a shared link, a refresh or
  an old order never touches a bag the shopper filled since.

  SWAP POINT: the server knows what an order bought; this list only stands in
  for the browser, which has to know before the server answers.
*/

function isStartedLine(value: unknown): value is StartedOrderLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return typeof line.variantId === "string" && typeof line.qty === "number" && line.qty > 0;
}

function isStartedOrder(value: unknown): value is StartedOrder {
  if (!value || typeof value !== "object") return false;
  const order = value as Record<string, unknown>;
  return (
    typeof order.orderNumber === "string" &&
    typeof order.storeSlug === "string" &&
    Array.isArray(order.lines) &&
    order.lines.every(isStartedLine)
  );
}

/** The records, one per order number. A damaged or blocked store reads as empty. */
function readStartedOrders(): Record<string, StartedOrder> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(
        (entry): entry is [string, StartedOrder] => isStartedOrder(entry[1]),
      ),
    );
  } catch {
    return {};
  }
}

/** Keeps the records. Blocked storage leaves them as they were. */
function writeStartedOrders(orders: Record<string, StartedOrder>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Private mode or a full quota: the order is known for this page load only.
  }
}

/** Remembers what a checkout is about to pay for, in place of an older record of that order. */
export function rememberStartedOrder(order: StartedOrder): void {
  writeStartedOrders({ ...readStartedOrders(), [order.orderNumber]: order });
}

/**
 * The order this browser started, and it forgets it: the next call finds
 * nothing, so a page that runs its effects twice takes the lines once.
 */
export function takeStartedOrder(orderNumber: string): StartedOrder | null {
  const orders = readStartedOrders();
  const order = orders[orderNumber];
  if (!order) return null;
  const rest = { ...orders };
  delete rest[orderNumber];
  writeStartedOrders(rest);
  return order;
}
