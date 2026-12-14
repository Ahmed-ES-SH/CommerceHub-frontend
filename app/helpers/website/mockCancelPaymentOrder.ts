import type { ActionResult } from "@/app/lib/global/actionResult";
import type { OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

export type CancelPaymentOrderError = "ALREADY_PAID" | "ORDER_NOT_CANCELLABLE";

export type CancelPaymentOrderResult = ActionResult<
  { orderNumber: string },
  CancelPaymentOrderError
>;

/* Long enough to show the button's pending state, short enough not to annoy. */
const MOCK_LATENCY_MS = 600;

/*
  Cancels an order that waits for payment. The order's own state decides, not
  the page: a paid order cannot be cancelled, because the money is already on
  its way. The state travels with the request, because this helper runs in the
  browser and the sample orders stay on the server.

  SWAP POINT: replace the body with POST /orders/{orderNumber}/cancel and map
  the API's codes to ALREADY_PAID and ORDER_NOT_CANCELLABLE.
*/
export async function mockCancelPaymentOrder(request: {
  orderNumber: string;
  /** The order's own state, as the server sent it. */
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
}): Promise<CancelPaymentOrderResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (request.paymentStatus !== "unpaid" && request.paymentStatus !== "failed") {
    return { ok: false, code: "ALREADY_PAID" };
  }
  if (request.orderStatus !== "pending_payment") {
    return { ok: false, code: "ORDER_NOT_CANCELLABLE" };
  }
  return { ok: true, data: { orderNumber: request.orderNumber } };
}
