import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";

/**
 * The rule the API orders the open list by (contracts/admin.md, Needs action):
 * a failed refund or payment message always needs a person; an automatic refund
 * needs one unless it was sent back or is still on its way.
 */
export function adminAlertNeedsAction({ type, payment_status, is_refund_stopped }: AdminAlertRow): boolean {
  if (type === "refund_failed" || type === "webhook_processing_failed") return true;
  return is_refund_stopped || (payment_status !== "refunded" && payment_status !== "refund_pending");
}
