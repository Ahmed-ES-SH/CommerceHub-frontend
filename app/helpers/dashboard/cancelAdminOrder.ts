import { adminCancelRow } from "@/app/helpers/dashboard/adminOrderView";
import { SAMPLE_ADMIN_NAME } from "@/app/lib/dashboard/adminConstants";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { OrderHistoryEntry } from "@/app/lib/global/orderTypes";

export type CancelAdminOrderCode = "DEMO_READ_ONLY" | "CHANGED" | "FAILED";

function refusal(order: AdminOrderProgress, scenario: string): CancelAdminOrderCode | null {
  if (scenario === "demo") return "DEMO_READ_ONLY";
  if (scenario === "save-failed") return "FAILED";
  if (scenario === "order-changed" || adminCancelRow(order) !== "offered") return "CHANGED";
  return null;
}

/** The share is taken back at once, not when the refund arrives (DECISIONS.md). */
function cancelledOrder(order: AdminOrderProgress): AdminOrderProgress {
  const at = new Date().toISOString();
  const cause = {
    actor_type: "admin",
    actor_name: SAMPLE_ADMIN_NAME,
    reason: "ADMIN_CANCELLED",
    at,
  } as const;
  const entries: OrderHistoryEntry[] = [
    { axis: "order", from: "confirmed", to: "cancelled", ...cause },
    { axis: "payment", from: "paid", to: "refund_pending", ...cause },
  ];
  return {
    ...order,
    status: "cancelled",
    payment_status: "refund_pending",
    reversed_share_cents: order.vendor_share_cents,
    vendor_share_cents: 0,
    platform_fee_cents: 0,
    available_at: null,
    restocked_at: at,
    history: [...order.history, ...entries],
  };
}

/*
  SWAP POINT: POST /admin/orders/{number}/cancel. The API owns the rules, the
  refund and the money, and answers CHANGED (409) when the order moved while
  the admin looked at it.
*/
export async function cancelAdminOrder(
  order: AdminOrderProgress,
  scenario: string,
): Promise<ActionResult<AdminOrderProgress, CancelAdminOrderCode>> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const code = refusal(order, scenario);
  if (code) return { ok: false, code };
  return { ok: true, data: cancelledOrder(order) };
}
