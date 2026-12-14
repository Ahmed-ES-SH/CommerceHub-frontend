import { toShopperOrder } from "@/app/helpers/global/orderViews";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { orderCustomers } from "@/app/lib/global/mockData/orders/customers";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

const SAMPLE_SHOPPER_ID = orderCustomers.mona.customer.id;

const REVIEW_STATES: Record<string, Pick<ShopperOrder, "status" | "payment_status" | "fulfillment_status">> = {
  "waiting-payment": { status: "pending_payment", payment_status: "unpaid", fulfillment_status: "unfulfilled" },
  "confirmed-not-started": { status: "confirmed", payment_status: "paid", fulfillment_status: "unfulfilled" },
  "confirmed-processing": { status: "confirmed", payment_status: "paid", fulfillment_status: "processing" },
  "confirmed-shipped": { status: "confirmed", payment_status: "paid", fulfillment_status: "shipped" },
  "confirmed-delivered": { status: "confirmed", payment_status: "paid", fulfillment_status: "delivered" },
  "expired-unpaid": { status: "expired", payment_status: "failed", fulfillment_status: "unfulfilled" },
  "expired-refund-pending": { status: "expired", payment_status: "refund_pending", fulfillment_status: "unfulfilled" },
  "expired-refunded": { status: "expired", payment_status: "refunded", fulfillment_status: "unfulfilled" },
  "cancelled-refund-pending": { status: "cancelled", payment_status: "refund_pending", fulfillment_status: "unfulfilled" },
  "cancelled-refunded": { status: "cancelled", payment_status: "refunded", fulfillment_status: "unfulfilled" },
  "refund-failed": { status: "cancelled", payment_status: "refund_failed", fulfillment_status: "unfulfilled" },
};

/* SWAP POINT: GET /shopper/orders/{number}; return null for missing or forbidden orders. */
export async function getMyOrder(orderNumber: string, scenario = "normal"): Promise<ShopperOrder | null> {
  const record = mockOrders.find(
    (order) => order.number === orderNumber && order.customer.id === SAMPLE_SHOPPER_ID,
  );
  if (!record) return null;
  const order = toShopperOrder(record);
  return Object.hasOwn(REVIEW_STATES, scenario)
    ? applyReviewState(order, REVIEW_STATES[scenario])
    : order;
}

function applyReviewState(
  order: ShopperOrder,
  review: Pick<ShopperOrder, "status" | "payment_status" | "fulfillment_status">,
): ShopperOrder {
  const paymentWasTaken = ["paid", "refund_pending", "refunded", "refund_failed"].includes(review.payment_status);
  return {
    ...order,
    ...review,
    reserved_until: review.status === "pending_payment" ? "2026-12-15T15:45:00Z" : null,
    paid_at: paymentWasTaken ? order.paid_at ?? order.placed_at : null,
    shipped_at: review.fulfillment_status === "shipped" ? order.shipped_at ?? order.placed_at : null,
    delivered_at: review.fulfillment_status === "delivered" ? order.delivered_at ?? order.placed_at : null,
    refunded_at: review.payment_status === "refunded" ? order.refunded_at ?? order.placed_at : null,
  };
}
