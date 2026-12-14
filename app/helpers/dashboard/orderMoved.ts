import type { FulfillmentStatus, OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

type OrderStanding = {
  id: string;
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
};

/*
  Whether the server now says something else about an order than it did when
  the page took it: another order or another status. A refresh hands over a
  new object for the same order, so identity cannot tell; the statuses can.
*/
export function orderMoved(before: OrderStanding, now: OrderStanding): boolean {
  return (
    before.id !== now.id ||
    before.status !== now.status ||
    before.payment_status !== now.payment_status ||
    before.fulfillment_status !== now.fulfillment_status
  );
}
