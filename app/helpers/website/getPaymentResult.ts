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

/** Everything about the order itself: it only leaves the server for its owner. */
export type PaymentOrderDetails = {
  order: ShopperOrder;
  items: PaymentResultItem[];
  totals: PaymentResultTotals;
  /** The day the order was placed. */
  placedOn: string;
  /** The moment the items are held until, while the order waits for payment. */
  holdUntil: string | null;
  /** The shipping address, part by part. */
  addressLines: string[];
  /** True when the payment arrived after the order had expired. */
  paymentCameTooLate: boolean;
};

/** The payment's answer, and the order's own details when the shopper owns it. */
export type PaymentResult = {
  outcome: PaymentOutcome;
  orderNumber: string;
  storeSlug: string;
  details: PaymentOrderDetails | null;
};

/*
  The order's own state decides what the shopper sees; the number in the
  address is only a key that finds it.

  SWAP POINT: replace this sample lookup with GET /orders/{orderNumber}. The
  real answer holds the details only for the buyer's own cookie; this sample
  takes the "owned" flag, because the sample session lives in the browser and
  the server cannot check it.
*/
export function getPaymentResult(request: {
  orderNumber: string;
  storeSlug: string;
  locale: Locale;
  /** Stripe sent the shopper back without paying. */
  canceled: boolean;
  /** The order belongs to the shopper asking: only then do its details leave the server. */
  owned: boolean;
}): PaymentResult | null {
  const record = mockOrders.find((order) => order.number === request.orderNumber);
  if (!record || record.store.slug !== request.storeSlug) return null;
  const order = toShopperOrder(record);
  const answer = {
    outcome: outcomeOf(order, request.canceled),
    orderNumber: order.number,
    storeSlug: record.store.slug,
  };
  if (!request.owned) return { ...answer, details: null };

  return {
    ...answer,
    details: {
      order,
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
      addressLines: addressLines(order.shipping_address, request.locale),
      paymentCameTooLate: order.status === "expired" && moneyWasTaken(order.payment_status),
    },
  };
}

/** The parts of the address that are filled in, in the order they are written. */
function addressLines(address: ShippingAddress, locale: Locale): string[] {
  const parts = [
    address.recipient_name,
    address.line1,
    address.line2,
    `${address.city} ${address.postal_code}`,
    countryName(address.country, locale),
  ];
  return parts.filter((part): part is string => Boolean(part?.trim()));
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
