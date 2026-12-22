import { formatMoney } from "@/app/helpers/global/formatMoney";
import type { ResolvedCart, ResolvedCartLine } from "@/app/helpers/website/resolveCart";
import { calculateOrderTotals, type OrderTotalsCents } from "@/app/helpers/website/orderTotals";
import type { AppliedCoupon } from "@/app/helpers/website/mockApplyCoupon";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";

export type CheckoutRequest = {
  storeSlug: string;
  store: StoreCard;
  /** The bags the page shows, already joined with the catalogue: the shopper's, or a review state's. */
  resolved: ResolvedCart;
  scenario: string;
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

export type CheckoutData = {
  store: StoreCard;
  lines: ResolvedCartLine[];
  itemCount: number;
  /** The subtotal in cents, before any discount. */
  subtotalCents: number;
  totals: CheckoutTotals;
  /** The line whose stock ran out, when one did. */
  stockShortfall: { productName: string; available: number } | null;
  /** A sold out line is in the bag, so the bag cannot be paid for. */
  hasUnavailableItem: boolean;
  cartCombined: { productName: string; quantity: number }[];
  unavailable: boolean;
};

// SWAP POINT: replace this sample cart/catalog join with GET /checkout/{storeSlug}.
export function getCheckoutData(request: CheckoutRequest): CheckoutData {
  const group = request.resolved.stores.find((store) => store.storeSlug === request.storeSlug);
  const subtotalCents = group?.totals.subtotal_cents ?? 0;
  const totals = calculateOrderTotals(subtotalCents, discountFor(subtotalCents, request.coupon));
  const adjustedLine = group?.lines.find((line) => line.adjustment?.type === "quantity_reduced");

  return {
    store: request.store,
    lines: group?.lines ?? [],
    itemCount: group?.itemCount ?? 0,
    subtotalCents,
    totals: formatTotals({
      totals,
      locale: request.locale,
      subtotalCents,
      hasCoupon: request.coupon !== null,
    }),
    stockShortfall: adjustedLine
      ? { productName: adjustedLine.productName, available: adjustedLine.adjustment?.to ?? 0 }
      : null,
    hasUnavailableItem: group?.hasUnavailableItem ?? false,
    cartCombined: request.resolved.adjustments
      .filter((adjustment) => adjustment.type === "quantity_reduced")
      .map((adjustment) => ({ productName: adjustment.productName, quantity: adjustment.to })),
    unavailable: group?.canSell === false,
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
