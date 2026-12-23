import { countryName } from "@/app/helpers/global/countryName";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { mapItemImage } from "@/app/helpers/website/cartMappers";
import { sampleProductIcon } from "@/app/helpers/website/catalogFallback";
import { mapTheme } from "@/app/helpers/website/catalogMappers";
import { moneyWasTaken, outcomeOf } from "@/app/helpers/website/paymentOutcome";
import type { Locale } from "@/app/lib/global/locales";
import type { ApiOrderAddress, ApiPaymentOrder } from "@/app/lib/website/paymentOrderSchema";
import type {
  OpenPayment,
  PaymentResult,
  PaymentResultItem,
  PaymentResultTotals,
} from "@/app/lib/website/paymentResultTypes";

/* How Laravel's order maps onto paymentResultTypes.ts. */

function toItem(item: ApiPaymentOrder["items"][number], locale: Locale): PaymentResultItem {
  return {
    id: String(item.variant_id),
    name: item.product_name,
    variantTitle: item.variant_label,
    image: mapItemImage(item.image, item.product_name),
    icon: sampleProductIcon(item.product_slug),
    quantity: item.quantity,
    unitPrice: formatMoney(item.unit_price_cents, locale),
    lineTotal: formatMoney(item.line_total_cents, locale),
  };
}

function toTotals(order: ApiPaymentOrder, locale: Locale): PaymentResultTotals {
  return {
    subtotal: formatMoney(order.subtotal_cents, locale),
    discount: order.discount_cents > 0 ? formatMoney(order.discount_cents, locale) : null,
    shipping: order.shipping_cents > 0 ? formatMoney(order.shipping_cents, locale) : null,
    tax: formatMoney(order.tax_cents, locale),
    total: formatMoney(order.grand_total_cents, locale),
  };
}

/** In the order they are written. The city and the postal code are one part. */
function toAddressParts(address: ApiOrderAddress, locale: Locale): string[] {
  const parts = [
    address.recipient_name,
    address.line1,
    address.line2,
    [address.city, address.postal_code].filter(Boolean).join(" "),
    address.state,
    address.country && countryName(address.country, locale),
  ];
  return parts.flatMap((part) => part?.trim() || []);
}

function toOpenPayment(order: ApiPaymentOrder): OpenPayment | null {
  const { checkout_url: url, reserved_until: holdUntil } = order;
  if (url === null || holdUntil === null) return null;
  return { url, holdUntil, msLeft: Math.max(0, Date.parse(holdUntil) - Date.now()) };
}

export function toPaymentResult(
  order: ApiPaymentOrder,
  { locale, canceled }: { locale: Locale; canceled: boolean },
): PaymentResult {
  const outcome = outcomeOf(order.status, order.payment_status, canceled);
  return {
    orderNumber: order.number,
    status: order.status,
    paymentStatus: order.payment_status,
    outcome,
    store: { slug: order.store.slug, name: order.store.name, theme: mapTheme(order.store.theme) },
    items: order.items.map((item) => toItem(item, locale)),
    totals: toTotals(order, locale),
    placedAt: order.created_at,
    addressParts: toAddressParts(order.shipping_address, locale),
    // Someone who may have just paid is never offered to pay again.
    payment: outcome === "notPaid" ? toOpenPayment(order) : null,
    paymentCameTooLate: order.status === "expired" && moneyWasTaken(order.payment_status),
  };
}
