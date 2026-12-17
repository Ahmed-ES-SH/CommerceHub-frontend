import { SAMPLE_NOW } from "@/app/lib/dashboard/vendorConstants";
import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
} from "@/app/lib/global/orderTypes";

const DELIVERY_WAIT_MS = 48 * 60 * 60 * 1000;

type AttentionOrder = {
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  placed_at: string;
  paid_at: string | null;
};

/** A paid order the store has not started two days after payment. */
export function adminDeliveryNeedsAction(order: AttentionOrder): boolean {
  if (
    order.status !== "confirmed"
    || order.payment_status !== "paid"
    || order.fulfillment_status !== "unfulfilled"
  ) return false;
  const since = Date.parse(order.paid_at ?? order.placed_at);
  return Number.isFinite(since) && Date.parse(SAMPLE_NOW) - since > DELIVERY_WAIT_MS;
}
