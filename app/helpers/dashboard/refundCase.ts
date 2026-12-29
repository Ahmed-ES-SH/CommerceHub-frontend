import type { PaymentStatus } from "@/app/lib/global/orderTypes";

/**
 * Where the refund of an alert stands. Every text of an alert about the money
 * follows this, and whether the alert is still open.
 *
 * - `failed`: the refund failed
 * - `requested`: the request keeps failing and CommerceHub still asks Stripe for it
 * - `stopped`: the automatic requests ended, and nothing confirms a refund
 * - `refunded`: the money is back with the customer
 * - `unknown`: anything else, which no page may guess about
 */
export type RefundCase = "failed" | "requested" | "stopped" | "refunded" | "unknown";

export function refundCase(paymentStatus: PaymentStatus | null, isStopped: boolean): RefundCase {
  switch (paymentStatus) {
    case "refund_failed":
      return "failed";
    case "refund_pending":
      return isStopped ? "stopped" : "requested";
    case "refunded":
      return "refunded";
    default:
      return "unknown";
  }
}

/** What has to reach the customer: what they paid, or the total when no payment says. */
export function owedCents<Total extends number | null>({
  paidCents,
  totalCents,
}: {
  paidCents: number | null;
  totalCents: Total;
}): number | Total {
  return paidCents ?? totalCents;
}
