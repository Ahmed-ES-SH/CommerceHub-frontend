import { mapCartItem } from "@/app/helpers/website/cartMappers";
import type { ApiOrderState, ApiQuote, ApiStartedCheckout } from "@/app/lib/website/checkoutSchemas";
import type { CheckoutQuote, OrderState, StartedCheckout } from "@/app/lib/website/checkoutTypes";

/* How Laravel's checkout answers map onto checkoutTypes.ts. */

export function toCheckoutQuote({ store, items, totals }: ApiQuote): CheckoutQuote {
  return {
    store: { slug: store.slug, name: store.name },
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
