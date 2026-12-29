import { AlertCircle, CreditCard, RotateCcw, Webhook, type LucideIcon } from "lucide-react";
import type { OrderAlertType } from "@/app/lib/global/orderTypes";

/** The icon of each kind of alert; the title always sits beside it. */
export const adminAlertIcons: Record<OrderAlertType, LucideIcon> = {
  refund_failed: CreditCard,
  auto_refund_order_not_payable: RotateCcw,
  auto_refund_amount_mismatch: AlertCircle,
  webhook_processing_failed: Webhook,
};
