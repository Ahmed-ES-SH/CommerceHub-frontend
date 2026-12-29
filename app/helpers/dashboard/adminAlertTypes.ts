import type { OrderAlertType } from "@/app/lib/global/orderTypes";

export const adminAlertTypes: readonly OrderAlertType[] = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
];
