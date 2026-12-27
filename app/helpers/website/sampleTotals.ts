import { FREE_SHIPPING_MIN_CENTS, SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";
import type { QuoteTotals } from "@/app/lib/website/checkoutTypes";

const TAX_RATE_PERCENT = 14;

/** The totals of a review state's sample bag. A shopper's own bag has only Laravel's quote. */
export function sampleTotals(subtotalCents: number): QuoteTotals {
  const shippingCents = subtotalCents >= FREE_SHIPPING_MIN_CENTS ? 0 : SHIPPING_FEE_CENTS;
  // Integer cents, half up.
  const taxCents = Math.floor((subtotalCents * TAX_RATE_PERCENT + 50) / 100);
  return {
    subtotalCents,
    discountCents: 0,
    shippingCents,
    taxCents,
    grandTotalCents: subtotalCents + shippingCents + taxCents,
  };
}
