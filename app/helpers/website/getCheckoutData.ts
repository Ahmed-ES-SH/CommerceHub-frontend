import { formatMoney } from "@/app/helpers/global/formatMoney";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import { calculateOrderTotals, type OrderTotalsCents } from "@/app/helpers/website/orderTotals";
import type { AppliedCoupon } from "@/app/helpers/website/mockApplyCoupon";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";

export type CheckoutRequest = {
  store: StoreCard;
  /** This store's bag: the shopper's, or a review state's. Undefined while there is none to show. */
  bag: CartStore | undefined;
  locale: Locale;
  /** The coupon the shopper applied, when there is one. */
  coupon: AppliedCoupon | null;
};

/** What the coupon does to the shipping, in the words of the page. */
export type CouponShippingNote = {
  /** What the items come to after the discount. */
  discountedSubtotal: string;
  /** What the items have to come to for free shipping. */
  threshold: string;
};

export type CheckoutTotals = {
  subtotal: string;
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
  totals: CheckoutTotals;
};

/*
  SWAP POINT: the subtotal is Laravel's, but shipping, tax and total are only
  an estimate made here. Plan 04 replaces them with the totals of
  GET /checkout/{storeSlug}/quote.
*/
export function getCheckoutData({ store, bag, locale, coupon }: CheckoutRequest): CheckoutData {
  const lines = (bag?.items ?? []).map((item) => toLine(item, locale));
  const subtotalCents = bag?.subtotalCents ?? 0;
  const totals = calculateOrderTotals(subtotalCents, discountFor(subtotalCents, coupon));

  return {
    store,
    lines,
    itemCount: unitsInBag(lines),
    totals: formatTotals({ totals, locale, subtotalCents, hasCoupon: coupon !== null }),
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

/** What the coupon takes off the subtotal. */
function discountFor(subtotalCents: number, coupon: AppliedCoupon | null): number {
  if (!coupon) return 0;
  return Math.round((subtotalCents * coupon.percent) / 100);
}

/** The price lines of the page, in the money of the shopper. */
function formatTotals(request: {
  totals: OrderTotalsCents;
  locale: Locale;
  subtotalCents: number;
  hasCoupon: boolean;
}): CheckoutTotals {
  const { totals, locale } = request;
  const discountedSubtotal = totals.subtotal_cents - totals.discount_cents;
  return {
    subtotal: formatMoney(totals.subtotal_cents, locale),
    discount: formatMoney(totals.discount_cents, locale),
    shipping: formatMoney(totals.shipping_cents, locale),
    tax: formatMoney(totals.tax_cents, locale),
    total: formatMoney(totals.grand_total_cents, locale),
    freeShippingThreshold: formatMoney(FREE_SHIPPING_MIN_CENTS, locale),
    isShippingFree: totals.shipping_cents === 0 && totals.subtotal_cents > 0,
    discountCents: totals.discount_cents,
    couponNote: couponShippingNote({ ...request, discountedSubtotal }),
  };
}

/**
 * The note under the shipping line: the discount took the items below the
 * free shipping threshold, so the shipping is charged now.
 */
function couponShippingNote(request: {
  hasCoupon: boolean;
  subtotalCents: number;
  discountedSubtotal: number;
  locale: Locale;
}): CouponShippingNote | null {
  const crossedFreeShipping =
    request.subtotalCents >= FREE_SHIPPING_MIN_CENTS &&
    request.discountedSubtotal < FREE_SHIPPING_MIN_CENTS;
  if (!request.hasCoupon || !crossedFreeShipping) return null;
  return {
    discountedSubtotal: formatMoney(request.discountedSubtotal, request.locale),
    threshold: formatMoney(FREE_SHIPPING_MIN_CENTS, request.locale),
  };
}
