import { formatMoney } from "@/app/helpers/global/formatMoney";
import { toShopperOrder } from "@/app/helpers/global/orderViews";
import {
  moneyWasTaken,
  outcomeOf,
  type PaymentOutcome,
} from "@/app/helpers/website/paymentOutcome";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { ShippingAddress, ShopperOrder } from "@/app/lib/global/orderTypes";

type PaymentResultItem = {
  id: string;
  name: string;
  variantTitle: string;
  image: ImageResource | null;
  icon: ProductIconName;
  qty: number;
  unitPrice: string;
  lineTotal: string;
};

export type PaymentResultTotals = {
  subtotal: string;
  discount: string;
  shipping: string;
  tax: string;
  total: string;
  shippingIsFree: boolean;
  discountCents: number;
};

export type PaymentResult = {
  outcome: PaymentOutcome;
  order: ShopperOrder;
  itemCount: number;
  items: PaymentResultItem[];
  totals: PaymentResultTotals;
  /** The day the order was placed. */
  placedOn: string;
  /** The moment the items are held until, while the order waits for payment. */
  holdUntil: string | null;
  shippingAddress: string;
  /** True when the payment arrived after the order had expired. */
  paymentCameTooLate: boolean;
};

/* Arabic reads a list of address parts with its own comma. */
const ADDRESS_SEPARATOR: Record<Locale, string> = { en: ", ", ar: "، " };

/*
  The order's own state decides what the shopper sees; the number in the
  address is only a key that finds it.

  SWAP POINT: replace this sample lookup with GET /orders/{orderNumber}, and
  keep the missing-order answer null so the page can send a real 404.
*/
export function getPaymentResult(request: {
  orderNumber: string;
  storeSlug: string;
  locale: Locale;
  /** Stripe sent the shopper back without paying. */
  canceled: boolean;
}): PaymentResult | null {
  const record = mockOrders.find((order) => order.number === request.orderNumber);
  if (!record || record.store.slug !== request.storeSlug) return null;
  const order = toShopperOrder(record);

  return {
    outcome: outcomeOf(order, request.canceled),
    order,
    itemCount: order.items.reduce((count, line) => count + line.qty, 0),
    items: order.items.map((line) => ({
      id: line.id,
      name: line.product_name,
      variantTitle: line.variant_title,
      image: line.image,
      icon: line.icon,
      qty: line.qty,
      unitPrice: formatMoney(line.unit_price_cents, request.locale),
      lineTotal: formatMoney(line.line_total_cents, request.locale),
    })),
    totals: {
      subtotal: formatMoney(order.totals.subtotal_cents, request.locale),
      discount: formatMoney(order.totals.discount_cents, request.locale),
      shipping: formatMoney(order.totals.shipping_cents, request.locale),
      tax: formatMoney(order.totals.tax_cents, request.locale),
      total: formatMoney(order.totals.grand_total_cents, request.locale),
      shippingIsFree: order.totals.shipping_cents === 0,
      discountCents: order.totals.discount_cents,
    },
    placedOn: formatDate(order.placed_at, request.locale),
    holdUntil: order.reserved_until,
    shippingAddress: addressLine(order.shipping_address, request.locale),
    paymentCameTooLate: order.status === "expired" && moneyWasTaken(order.payment_status),
  };
}

function addressLine(address: ShippingAddress, locale: Locale): string {
  const parts = [
    address.recipient_name,
    address.line1,
    address.line2,
    `${address.city} ${address.postal_code}`,
    countryName(address.country, locale),
  ];
  return parts
    .filter((part): part is string => Boolean(part?.trim()))
    .join(ADDRESS_SEPARATOR[locale]);
}

/* The country comes from the language, so the address reads in both. */
function countryName(code: string, locale: Locale): string {
  if (!/^[A-Za-z]{2}$/.test(code)) return code;
  return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
}

/* The sample timestamps are in UTC, so the page shows them in UTC. */
function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(iso));
}
