"use client";

import { useMemo } from "react";
import { bagKey, hasEnoughStock } from "@/app/helpers/website/checkoutBag";
import type { PaymentFailure, QuoteFailure } from "@/app/helpers/website/checkoutFailures";
import { checkoutProblemOf } from "@/app/helpers/website/checkoutProblem";
import { getCheckoutData } from "@/app/helpers/website/getCheckoutData";
import { startingAddress } from "@/app/helpers/website/startingAddress";
import { useSession } from "@/app/hooks/global/useSession";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import { useCheckoutPayment } from "@/app/hooks/website/useCheckoutPayment";
import { useCheckoutPricing } from "@/app/hooks/website/useCheckoutPricing";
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

const NO_FIELDS: readonly ShippingAddressField[] = [];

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
  // The server lets only a signed-in shopper in. Someone who signed out in
  // another tab signs in again, and comes back to this bag.
  const signInHref = routes.login(locale, routes.checkout(locale, store.slug));

  const bag = cart.stores.find((group) => group.store.slug === store.slug);
  const currentKey = payableKey(cart, bag);
  const pricing = useCheckoutPricing({
    storeSlug: store.slug,
    locale,
    userId: session.status === "signedIn" ? session.me.id : null,
    currentKey,
    isSaving: cart.saving,
  });
  const { quote, updating, totals: quotedTotals, lostFreeShipping } = pricing;
  const payment = useCheckoutPayment({
    storeSlug: store.slug,
    locale,
    currentKey,
    onCouponRefused: pricing.refusedAtPayment,
    onPaid: pricing.forgetCoupon,
  });
  const paymentFailure = payment.failure;

  const checkout = useMemo(
    () => getCheckoutData({ store, bag, locale, totals: quotedTotals, lostFreeShipping }),
    [bag, locale, lostFreeShipping, quotedTotals, store],
  );

  const recipientName = session.status === "signedIn" ? session.me.name : "";
  const addressDefaults = useMemo(() => startingAddress(recipientName), [recipientName]);

  const canPay = quote.isReady && !payment.isOpening && !payment.mustWait;
  function pay(address: ShippingAddress) {
    if (canPay) void payment.pay(address, pricing.payCode);
  }

  const answeredView = answeredViewOf(bag, paymentFailure, quote.failure);
  const problem = checkoutProblemOf({ items: bag?.items ?? [], paymentFailure, quoteFailure: quote.failure });
  const paidOrder = paymentFailure?.kind === "alreadyPaid" ? paymentFailure.orderNumber : null;

  return {
    checkout,
    // The form also waits for who is signed in: it starts with their name.
    view: session.status === "unknown" ? "loading" : (answeredView ?? viewOf(cart.status, bag)),
    answeredView,
    problem,
    updating,
    isDemoStore: quote.lastQuote?.store.isDemo ?? false,
    locked: payment.isOpening,
    canPay,
    isRetry: problem?.kind === "payment" || problem?.kind === "paymentWait",
    pay,
    refusedFields: paymentFailure?.kind === "address" ? paymentFailure.fields : NO_FIELDS,
    paidOrderHref: paidOrder && routes.paymentResult(locale, store.slug, paidOrder),
    retryTotal: quote.retry,
    retryBlocked: quote.mustWait,
    // A shopper who signed out meanwhile signs in first.
    signInRequired: session.status === "signedOut",
    signInHref,
    addressDefaults,
    coupon: pricing.coupon,
    reloadCart: cart.reload,
    editCartHref: routes.cart(locale),
    backToCartHref: routes.cart(locale),
  };
}
