import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
} from "@/app/lib/global/orderTypes";

type DeliveryActionOrder = {
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
};

/** The seller still has to pack or ship a confirmed, paid order. */
export function needsDeliveryAction(order: DeliveryActionOrder): boolean {
  return (
    order.status === "confirmed" &&
    order.payment_status === "paid" &&
    (order.fulfillment_status === "unfulfilled" || order.fulfillment_status === "processing")
  );
}
