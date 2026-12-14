import { FREE_SHIPPING_MIN_CENTS, SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";

export type OrderTotalsCents = {
  subtotal_cents: number;
  discount_cents: number;
  shipping_cents: number;
  tax_cents: number;
  grand_total_cents: number;
};

const TAX_RATE_PERCENT = 14;

/** All amounts stay in integer cents; tax rounds half up on discounted goods only. */
export function calculateOrderTotals(
  subtotalCents: number,
  discountCents = 0,
): OrderTotalsCents {
  const discount = Math.min(subtotalCents, Math.max(0, discountCents));
  const discountedSubtotal = subtotalCents - discount;
  const shipping = discountedSubtotal >= FREE_SHIPPING_MIN_CENTS ? 0 : SHIPPING_FEE_CENTS;
  const tax = Math.floor((discountedSubtotal * TAX_RATE_PERCENT + 50) / 100);

  return {
    subtotal_cents: subtotalCents,
    discount_cents: discount,
    shipping_cents: shipping,
    tax_cents: tax,
    grand_total_cents: discountedSubtotal + shipping + tax,
  };
}
