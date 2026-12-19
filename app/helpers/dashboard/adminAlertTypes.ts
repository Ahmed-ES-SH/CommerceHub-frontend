import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

export const adminAlertTypes: readonly AdminAlert["type"][] = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
];
