import type { ActionResult } from "@/app/lib/global/actionResult";
import type { OrderHistoryReason, ShopperOrder } from "@/app/lib/global/orderTypes";

export type CancelMyOrderCode = "ORDER_NOT_CANCELLABLE" | "ORDER_ALREADY_PAID" | "FAILED";

export const ENABLE_CANCEL_AND_REFUND = true;

/* SWAP POINT: POST /shopper/orders/{number}/cancel; the API owns eligibility and refund state. */
export async function cancelMyOrder(
  order: ShopperOrder,
  scenario: string,
): Promise<ActionResult<ShopperOrder, CancelMyOrderCode>> {
  try {
    return await requestCancellation(order, scenario);
  } catch {
    return { ok: false, code: "FAILED" };
  }
}

async function requestCancellation(
  order: ShopperOrder,
  scenario: string,
): Promise<ActionResult<ShopperOrder, CancelMyOrderCode>> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const mockedFailure = mockFailureCode(scenario);
  if (mockedFailure) return { ok: false, code: mockedFailure };
  const code = cancellationError(order);
  if (code) return { ok: false, code };
  return { ok: true, data: cancelledOrder(order, new Date().toISOString()) };
}

function mockFailureCode(scenario: string): CancelMyOrderCode | null {
  const failureScenarios: Record<string, CancelMyOrderCode> = {
    "cancel-failed": "FAILED",
    "cancel-too-late": "ORDER_NOT_CANCELLABLE",
    "cancel-already-paid": "ORDER_ALREADY_PAID",
  };
  return Object.hasOwn(failureScenarios, scenario) ? failureScenarios[scenario] : null;
}

function cancellationError(order: ShopperOrder): CancelMyOrderCode | null {
  if (order.status === "pending_payment" && order.payment_status === "unpaid") return null;
  if (order.status === "pending_payment" && order.payment_status === "paid") return "ORDER_ALREADY_PAID";
  return order.status === "confirmed" && order.payment_status === "paid" && order.fulfillment_status === "unfulfilled"
    ? null
    : "ORDER_NOT_CANCELLABLE";
}

function cancelledOrder(order: ShopperOrder, at: string): ShopperOrder {
  const unpaid = order.status === "pending_payment";
  const status = unpaid ? "expired" : "cancelled";
  const paymentStatus = unpaid ? "unpaid" : "refund_pending";
  const reason: OrderHistoryReason = unpaid ? "CUSTOMER_ABANDONED" : "CUSTOMER_CANCELLED";
  return {
    ...order,
    status,
    payment_status: paymentStatus,
    fulfillment_status: "unfulfilled",
    refunded_at: null,
    history: [
      ...order.history,
      { axis: "order", from: order.status, to: status, actor_type: "customer", reason, at },
      ...(!unpaid
        ? [{
            axis: "payment" as const,
            from: "paid" as const,
            to: "refund_pending" as const,
            actor_type: "customer" as const,
            reason,
            at,
          }]
        : []),
    ],
  };
}
