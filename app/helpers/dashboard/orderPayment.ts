import type { OrderHistoryReason, ShopperHistoryReason } from "@/app/lib/global/orderTypes";

type PaidOrder = {
  paid_at: string | null;
  history: readonly { reason: OrderHistoryReason | ShopperHistoryReason | null }[];
};

/**
 * True when the shopper paid another sum than the order's total. The order was
 * cancelled for it, and what goes back is what was paid, which the answer
 * doesn't hold: the total must not be named as the refund or as the amount paid.
 */
export function paidAnotherAmount({ history }: Pick<PaidOrder, "history">): boolean {
  return history.some((entry) => entry.reason === "AMOUNT_MISMATCH");
}

/** True when a payment arrived and it was the total: only then does a receipt show what was paid. */
export function paidTheTotal(order: PaidOrder): boolean {
  return order.paid_at !== null && !paidAnotherAmount(order);
}
