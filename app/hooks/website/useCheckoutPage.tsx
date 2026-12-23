"use client";

import { useMemo } from "react";
import { bagKey, hasEnoughStock } from "@/app/helpers/website/checkoutBag";
import type { PaymentFailure, QuoteFailure } from "@/app/helpers/website/checkoutFailures";
import { checkoutProblemOf } from "@/app/helpers/website/checkoutProblem";
import { getCheckoutData } from "@/app/helpers/website/getCheckoutData";
import { addressDefaultsFor } from "@/app/helpers/website/sampleAddress";
import { sampleBagsFor } from "@/app/helpers/website/sampleBags";
import { sampleTotals } from "@/app/helpers/website/sampleTotals";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import { useCheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import { useCheckoutPayment } from "@/app/hooks/website/useCheckoutPayment";
import { useCheckoutQuote } from "@/app/hooks/website/useCheckoutQuote";
import type { CartStore } from "@/app/lib/global/cartTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ShopperCartSnapshot } from "@/app/lib/global/shopperCart/shopperCartTypes";
import type { ShippingAddress, ShippingAddressField } from "@/app/lib/website/shippingAddressSchema";

/** The states that can replace the form after an answer from Laravel. */
export type AnsweredView = "unavailable" | "empty" | "paid";

/** What stands under the awning. "open" is the bag with its form. */
type CheckoutView = "loading" | "failed" | "open" | AnsweredView;

/** The review states of a failed payment (research R6). */
const SAMPLE_FAILURES: Partial<Record<string, PaymentFailure>> = {
  "payment-failed": { kind: "payment" },
  "not-enough-stock": { kind: "stock", variantIds: [] },
};

const NO_FIELDS: readonly ShippingAddressField[] = [];

/** Coupons come later (plan 11): only their review states show the field. */
function isCouponScenario(scenario: string): boolean {
  return scenario === "coupon" || scenario.startsWith("coupon-");
}

/** The bagKey() of a bag Laravel can price as it is on screen: saved, open and in stock. Null for any other. */
function payableKey(cart: ShopperCartSnapshot, bag: CartStore | undefined): string | null {
  const isSaved = cart.owner === "account" && !cart.saving;
  return isSaved && bag?.canSell && hasEnoughStock(bag.items) ? bagKey(bag.items) : null;
}

/** What Laravel's answers say instead of the form, whatever the cart on screen still shows. */
function answeredViewOf(
  bag: CartStore | undefined,
  paymentFailure: PaymentFailure | null,
  quoteFailure: QuoteFailure | null,
): AnsweredView | null {
  const kinds = [paymentFailure?.kind, quoteFailure?.kind];
  // As long as the bag holds something, the message stands above the payment button.
  if (kinds.includes("alreadyPaid") && (!bag || kinds.includes("empty"))) return "paid";
  if (kinds.includes("closed")) return "unavailable";
  return kinds.includes("empty") ? "empty" : null;
}

/** A bag is only called empty once the cart is there: a guest cart may still be on its way into it. */
function viewOf(cartStatus: ShopperCartSnapshot["status"], bag: CartStore | undefined): CheckoutView {
  if (bag) return bag.canSell ? "open" : "unavailable";
  return cartStatus === "ready" ? "empty" : cartStatus;
}

export function useCheckoutPage(locale: Locale, store: StoreCard) {
  const cart = useShopperCartBags();
  const session = useSession();
  const scenario = useMockScenario();
  const isPreview = scenario !== "normal";
  // The server lets only a signed-in shopper in. Someone who signed out in
  // another tab signs in again, and comes back to this bag.
  const signInHref = routes.login(locale, routes.checkout(locale, store.slug));

  // A review state shows its own sample bag, whatever the shopper's cart holds.
  const sampleBags = useMemo(() => sampleBagsFor(scenario), [scenario]);
  const isSample = sampleBags !== null;
  const bags: CartStore[] = sampleBags ?? cart.stores;
  const bag = bags.find((group) => group.store.slug === store.slug);

  const currentKey = isSample ? null : payableKey(cart, bag);
  const quote = useCheckoutQuote({ storeSlug: store.slug, locale, currentKey });
  const payment = useCheckoutPayment({ storeSlug: store.slug, locale, currentKey });
  const paymentFailure = SAMPLE_FAILURES[scenario] ?? payment.failure;

  const coupon = useCheckoutCoupon({
    storeSlug: store.slug,
    scenario,
    subtotalCents: bag?.subtotalCents ?? 0,
  });

  /** Newer totals are on their way: the last ones stay on screen until then. */
  const updating = !isSample && (cart.saving || quote.isAsking);
  const quotedTotals = quote.isReady || updating ? quote.lastTotals : null;
  const checkout = useMemo(() => {
    const hasCoupon = coupon.applied !== null;
    if (!isSample) return getCheckoutData({ store, bag, locale, totals: quotedTotals, hasCoupon });
    // Without enough stock a bag has no totals, as a shopper's own (plan 04, D5).
    const totals = bag && hasEnoughStock(bag.items) ? sampleTotals(bag.subtotalCents, coupon.applied) : null;
    return getCheckoutData({ store, bag, locale, totals, hasCoupon });
  }, [bag, coupon.applied, isSample, locale, quotedTotals, store]);

  const recipientName = session.status === "signedIn" ? session.me.name : "";
  const addressDefaults = useMemo(
    () => addressDefaultsFor(scenario, recipientName),
    [recipientName, scenario],
  );

  const canPay = !isPreview && quote.isReady && !payment.isOpening && !payment.mustWait;
  function pay(address: ShippingAddress) {
    if (canPay) void payment.pay(address);
  }

  const answeredView = answeredViewOf(bag, paymentFailure, quote.failure);
  const problem = checkoutProblemOf({ items: bag?.items ?? [], paymentFailure, quoteFailure: quote.failure });
  const paidOrder = paymentFailure?.kind === "alreadyPaid" ? paymentFailure.orderNumber : null;

  return {
    checkout,
    scenario,
    isSample,
    isPreview,
    // The form also waits for who is signed in: it starts with their name.
    view: session.status === "unknown" ? "loading" : (answeredView ?? viewOf(isSample ? "ready" : cart.status, bag)),
    answeredView,
    problem,
    updating,
    locked: payment.isOpening || scenario === "opening-payment",
    canPay,
    isRetry: problem?.kind === "payment" || problem?.kind === "paymentWait",
    pay,
    refusedFields: paymentFailure?.kind === "address" ? paymentFailure.fields : NO_FIELDS,
    paidOrderHref: paidOrder && routes.paymentResult(locale, store.slug, paidOrder),
    retryTotal: quote.retry,
    retryBlocked: quote.mustWait,
    showsCoupon: isCouponScenario(scenario),
    // A shopper who signed out meanwhile signs in first; the review states keep the form.
    signInRequired: session.status === "signedOut" && !isSample,
    signInHref,
    missingFields: scenario === "missing",
    addressDefaults,
    coupon,
    reloadCart: cart.reload,
    editCartHref: routes.cart(locale),
    backToCartHref: routes.cart(locale),
  };
}
