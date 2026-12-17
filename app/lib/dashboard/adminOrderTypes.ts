import type { AdminOrder, RefundFailureReason } from "@/app/lib/global/orderTypes";

/*
  The part of an order that the client side of the details page works with:
  what cancelling changes, and the names its texts need. It leaves out the
  email, the address, the seller's own name and the Stripe numbers.
*/
export type AdminOrderProgress = Pick<
  AdminOrder,
  | "id"
  | "number"
  | "status"
  | "payment_status"
  | "fulfillment_status"
  | "placed_at"
  | "paid_at"
  | "coupon_code"
  | "platform_fee_cents"
  | "vendor_share_cents"
  | "reversed_share_cents"
  | "available_at"
  | "restocked_at"
  | "items"
  | "history"
> & {
  customer_name: string;
  store_name: string;
  total_cents: number;
  paid_cents: number | null;
  /** Why the last refund failed; null when none failed or Stripe gave no reason. */
  refund_failure_reason: RefundFailureReason | null;
};
