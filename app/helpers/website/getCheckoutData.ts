import { formatMoney } from "@/app/helpers/global/formatMoney";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";
import type { QuoteTotals } from "@/app/lib/website/checkoutTypes";

export type CheckoutRequest = {
  store: StoreCard;
  /** This store's bag: the shopper's, or a review state's. Undefined while there is none to show. */
  bag: CartStore | undefined;
  locale: Locale;
  /** Laravel's quote, or a review state's sample. Null while there is none to show. */
  totals: QuoteTotals | null;
  /** The quote says that the coupon's discount cost the bag its free shipping. */
  lostFreeShipping: boolean;
};

/** What the coupon does to the shipping, in the words of the page. */
export type CouponShippingNote = {
  /** What the items come to after the discount. */
  discountedSubtotal: string;
  /** What the items have to come to for free shipping. */
  threshold: string;
};

export type CheckoutTotals = {
  discount: string;
  shipping: string;
  tax: string;
  total: string;
  freeShippingThreshold: string;
  isShippingFree: boolean;
  discountCents: number;
  couponNote: CouponShippingNote | null;
};

export type CheckoutLine = Pick<
  CartItem,
  "variantId" | "productName" | "variantTitle" | "image" | "icon"
> & {
  /** The units the subtotal counts, or the wanted ones of a sold out line. */
  quantity: number;
  unitPrice: string;
  /** Null for a sold out line: the subtotal doesn't count it. */
  lineTotal: string | null;
};

export type CheckoutData = {
  store: StoreCard;
  lines: CheckoutLine[];
  itemCount: number;
  subtotal: string;
  /** What comes on top of the subtotal, and the total. Null while nobody knows. */
  totals: CheckoutTotals | null;
};

/** The bag and its totals, as the page writes them. Nothing is calculated here. */
export function getCheckoutData(request: CheckoutRequest): CheckoutData {
  const { store, bag, locale, totals, lostFreeShipping } = request;
  const lines = (bag?.items ?? []).map((item) => toLine(item, locale));
  const subtotalCents = totals?.subtotalCents ?? bag?.subtotalCents ?? 0;

  return {
    store,
    lines,
    itemCount: unitsInBag(lines),
    subtotal: formatMoney(subtotalCents, locale),
    totals: totals && formatTotals({ totals, locale, lostFreeShipping }),
  };
}

/** Laravel's subtotal counts only the units in stock, so the line does too and the lines add up to it. */
function toLine(item: CartItem, locale: Locale): CheckoutLine {
  const isSoldOut = item.available <= 0;
  const quantity = isSoldOut ? item.quantity : Math.min(item.quantity, item.available);
  return {
    variantId: item.variantId,
    productName: item.productName,
    variantTitle: item.variantTitle,
    image: item.image,
    icon: item.icon,
    quantity,
    unitPrice: formatMoney(item.unitPriceCents, locale),
    lineTotal: isSoldOut ? null : formatMoney(item.unitPriceCents * quantity, locale),
  };
}

/** The price lines of the page, in the money of the shopper. */
function formatTotals(request: {
  totals: QuoteTotals;
  locale: Locale;
  lostFreeShipping: boolean;
}): CheckoutTotals {
  const { totals, locale, lostFreeShipping } = request;
  const { subtotalCents, discountCents } = totals;
  return {
    discount: formatMoney(discountCents, locale),
    shipping: formatMoney(totals.shippingCents, locale),
    tax: formatMoney(totals.taxCents, locale),
    total: formatMoney(totals.grandTotalCents, locale),
    freeShippingThreshold: formatMoney(FREE_SHIPPING_MIN_CENTS, locale),
    isShippingFree: totals.shippingCents === 0 && subtotalCents > 0,
    discountCents,
    couponNote: lostFreeShipping
      ? {
          discountedSubtotal: formatMoney(subtotalCents - discountCents, locale),
          threshold: formatMoney(FREE_SHIPPING_MIN_CENTS, locale),
        }
      : null,
  };
}
