import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

/** A failed refund or payment message always needs a person; an automatic refund needs one until it was sent back. */
export function adminAlertNeedsAction(alert: AdminAlert): boolean {
  if (alert.type === "refund_failed" || alert.type === "webhook_processing_failed") return true;
  if (alert.payment_status === null) return true;
  return alert.payment_status !== "refunded" && alert.payment_status !== "refund_pending";
}
