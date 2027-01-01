import { mapCartItem } from "@/app/helpers/website/cartMappers";
import type {
  ApiOrderState,
  ApiQuote,
  ApiQuoteCoupon,
  ApiStartedCheckout,
} from "@/app/lib/website/checkoutSchemas";
import type {
  CheckoutQuote,
  OrderState,
  QuoteCoupon,
  StartedCheckout,
} from "@/app/lib/website/checkoutTypes";

/* How Laravel's checkout answers map onto checkoutTypes.ts. */

function toQuoteCoupon(coupon: ApiQuoteCoupon): QuoteCoupon {
  // Only "not_valid" comes without the coupon's terms.
  if (!("type" in coupon)) return coupon;
  const discount =
    coupon.type === "percentage"
      ? { type: coupon.type, percentBps: coupon.percent_bps, amountCents: null }
      : { type: coupon.type, amountCents: coupon.amount_cents, percentBps: null };
  const terms = {
    ...discount,
    code: coupon.code,
    minSubtotalCents: coupon.min_subtotal_cents,
    belowFreeShippingNotice: coupon.below_free_shipping_notice,
  };
  return coupon.applied
    ? { ...terms, applied: true, reason: null }
    : { ...terms, applied: false, reason: coupon.reason };
}

export function toCheckoutQuote({ store, items, totals, coupon }: ApiQuote): CheckoutQuote {
  return {
    coupon: coupon ? toQuoteCoupon(coupon) : null,
    store: { slug: store.slug, name: store.name, isDemo: store.is_demo ?? false },
    items: items.map(mapCartItem),
    totals: {
      subtotalCents: totals.subtotal_cents,
      discountCents: totals.discount_cents,
      shippingCents: totals.shipping_cents,
      taxCents: totals.tax_cents,
      grandTotalCents: totals.grand_total_cents,
    },
  };
}

export function toStartedCheckout(record: ApiStartedCheckout): StartedCheckout {
  return {
    number: record.number,
    checkoutUrl: record.checkout_url,
    reservedUntil: record.reserved_until,
    reused: record.reused,
  };
}

export function toOrderState(record: ApiOrderState): OrderState {
  return {
    number: record.number,
    status: record.status,
    paymentStatus: record.payment_status,
    fulfillmentStatus: record.fulfillment_status,
  };
}
