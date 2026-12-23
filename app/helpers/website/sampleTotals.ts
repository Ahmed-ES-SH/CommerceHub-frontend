import type { AppliedCoupon } from "@/app/helpers/website/mockApplyCoupon";
import { calculateOrderTotals } from "@/app/helpers/website/orderTotals";
import type { QuoteTotals } from "@/app/lib/website/checkoutTypes";

/** The totals of a review state's sample bag. A shopper's own bag has only Laravel's quote. */
export function sampleTotals(subtotalCents: number, coupon: AppliedCoupon | null): QuoteTotals {
  const discountCents = coupon ? Math.round((subtotalCents * coupon.percent) / 100) : 0;
  const totals = calculateOrderTotals(subtotalCents, discountCents);
  return {
    subtotalCents: totals.subtotal_cents,
    discountCents: totals.discount_cents,
    shippingCents: totals.shipping_cents,
    taxCents: totals.tax_cents,
    grandTotalCents: totals.grand_total_cents,
  };
}
