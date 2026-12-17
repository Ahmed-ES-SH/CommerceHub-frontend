import { toVendorOrder } from "@/app/helpers/global/orderViews";
import { copperKettleClock } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { PaymentStatus, VendorOrder } from "@/app/lib/global/orderTypes";

/*
  One order in the seller's view (build notes 7): the details page's record.
  The projection hides the shopper's email and the other stores' orders.
*/

/*
  Review states for the rows the sample orders do not hold: the payment of
  the order as it is in that state. Open the expired order CH-000109 with
  ?mock=expired-refunding, expired-refunded or expired-failed, and the
  cancelled order CH-000112 with ?mock=cancelled-refunding or
  cancelled-refund-failed.
*/
const PAYMENT_OF_SCENARIO: Record<string, PaymentStatus> = {
  "expired-refunding": "refund_pending",
  "expired-refunded": "refunded",
  "expired-failed": "failed",
  "cancelled-refunding": "refund_pending",
  "cancelled-refund-failed": "refund_failed",
};

/** The sample clock of the state: what "today" is for the hold on the share. */
export function vendorOrderNow(scenario: string): string {
  return copperKettleClock(scenario);
}

export type VendorOrderNeighbours = {
  newer: string | null;
  older: string | null;
};

/*
  SWAP POINT: the API sends the previous and next order numbers in the list's
  newest-first order; here they come from the same sample orders as getVendorOrder.
*/
export function getVendorOrderNeighbours(orderNumber: string): VendorOrderNeighbours {
  const index = copperKettleOrders.findIndex((order) => order.number === orderNumber);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: index > 0 ? copperKettleOrders[index - 1].number : null,
    older: index < copperKettleOrders.length - 1 ? copperKettleOrders[index + 1].number : null,
  };
}

/*
  GET /vendor/orders/{number}: the order, or null when the store has no such
  one. SWAP POINT: the API answers 404 for a wrong number and for another
  store's order alike; "?mock=failed" stands in for a failed call.
*/
export async function getVendorOrder(
  orderNumber: string,
  scenario = "normal",
): Promise<VendorOrder | null> {
  if (scenario === "failed") throw new Error("The order did not load");
  if (!vendorState(scenario).has_orders) return null;
  const record = copperKettleOrders.find((order) => order.number === orderNumber);
  if (!record) return null;

  const order = toVendorOrder(record);
  const payment = PAYMENT_OF_SCENARIO[scenario];
  const ended = order.status === "expired" || order.status === "cancelled";
  return payment && ended ? { ...order, payment_status: payment } : order;
}
