import type { DeliveryStep } from "@/app/helpers/dashboard/vendorOrderView";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { OrderHistoryEntry, VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The two changes a seller makes to an order (build notes 7): moving the
  delivery one step forward and "Cancel and refund". Both answer an
  ActionResult, so the page reads one shape.

  SWAP POINT: PATCH /vendor/orders/{number}/delivery and
  POST /vendor/orders/{number}/cancel. The API owns the rules and answers
  CHANGED (409) when the order moved while the seller looked at it. The two
  review names below stand in for the API's answers: "?mock=action-failed"
  and "?mock=action-changed".
*/

export type ChangeVendorOrderCode = "CHANGED" | "FAILED";
type Answer = ActionResult<VendorOrder, ChangeVendorOrderCode>;

const STEP_BEFORE: Record<DeliveryStep, VendorOrder["fulfillment_status"]> = {
  processing: "unfulfilled",
  shipped: "processing",
  delivered: "shipped",
};

function mockedFailure(scenario: string): ChangeVendorOrderCode | null {
  if (scenario === "action-failed") return "FAILED";
  if (scenario === "action-changed") return "CHANGED";
  return null;
}

/** The API's answer: the changed order, or null when the rules say the order is not as the seller saw it. */
async function answerOf(scenario: string, change: () => VendorOrder | null): Promise<Answer> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const code = mockedFailure(scenario);
    if (code) return { ok: false, code };
    const changed = change();
    return changed ? { ok: true, data: changed } : { ok: false, code: "CHANGED" };
  } catch {
    // A request that throws (no network, a broken answer) is the same "couldn't save" as a refusal.
    return { ok: false, code: "FAILED" };
  }
}

/** Moves the delivery to the next step. Delivery only moves forward. */
export function changeVendorDelivery(
  order: VendorOrder,
  step: DeliveryStep,
  scenario: string,
): Promise<Answer> {
  return answerOf(scenario, () => {
    if (order.fulfillment_status !== STEP_BEFORE[step]) return null;
    const at = new Date().toISOString();
    const entry: OrderHistoryEntry = {
      axis: "delivery",
      from: order.fulfillment_status,
      to: step,
      actor_type: "vendor",
      reason: null,
      at,
    };
    return {
      ...order,
      fulfillment_status: step,
      shipped_at: step === "shipped" ? at : order.shipped_at,
      delivered_at: step === "delivered" ? at : order.delivered_at,
      history: [...order.history, entry],
    };
  });
}

/** Cancels a confirmed order that is not packed yet; the share is taken back. */
export function cancelVendorOrder(order: VendorOrder, scenario: string): Promise<Answer> {
  return answerOf(scenario, () => {
    if (order.status !== "confirmed" || order.fulfillment_status !== "unfulfilled") return null;
    const at = new Date().toISOString();
    const entries: OrderHistoryEntry[] = [
      { axis: "order", from: "confirmed", to: "cancelled", actor_type: "vendor", reason: "VENDOR_CANCELLED", at },
      { axis: "payment", from: "paid", to: "refund_pending", actor_type: "vendor", reason: "VENDOR_CANCELLED", at },
    ];
    return {
      ...order,
      status: "cancelled",
      payment_status: "refund_pending",
      reversed_share_cents: order.vendor_share_cents,
      history: [...order.history, ...entries],
    };
  });
}
