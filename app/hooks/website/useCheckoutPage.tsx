"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getCheckoutData } from "@/app/helpers/website/getCheckoutData";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { mockStartCheckout, type StartCheckoutError } from "@/app/helpers/website/mockStartCheckout";
import { addressDefaultsFor } from "@/app/helpers/website/sampleAddress";
import { useCheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useCart } from "@/app/hooks/global/useCart";
import { useSession } from "@/app/hooks/global/useSession";
import { replaceCart } from "@/app/lib/global/cartStore";
import type { ShippingAddress } from "@/app/lib/website/shippingAddressSchema";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type CheckoutPhase = "idle" | "opening" | "failed" | "stock";

/** What the shopper cannot pay for, and what the page says about it. */
export type CheckoutProblem = "soldOut" | "stock" | "payment" | null;

/** What the server answered when the payment was to start. */
type CheckoutOutcome = "unavailable" | "empty" | null;

/**
 * The phase the page shows: the scenario opens it in a state, and the
 * attempt to pay decides it from then on (research R6).
 */
function phaseOf(scenario: string, attempt: CheckoutPhase): CheckoutPhase {
  if (attempt !== "idle") return attempt;
  if (scenario === "payment-failed") return "failed";
  if (scenario === "opening-payment") return "opening";
  return attempt;
}

/**
 * What the answer of the server means for the page: a store that cannot sell
 * and an empty bag are states of their own, not a failed payment.
 */
function answerOf(code: StartCheckoutError): { phase: CheckoutPhase; outcome: CheckoutOutcome } {
  if (code === "STORE_UNAVAILABLE") return { phase: "idle", outcome: "unavailable" };
  if (code === "EMPTY_BAG") return { phase: "idle", outcome: "empty" };
  if (code === "NOT_ENOUGH_STOCK") return { phase: "stock", outcome: null };
  return { phase: "failed", outcome: null };
}

/** The problem the page tells the shopper about, the first one that applies. */
function problemOf(phase: CheckoutPhase, hasUnavailableItem: boolean): CheckoutProblem {
  if (hasUnavailableItem) return "soldOut";
  if (phase === "stock") return "stock";
  if (phase === "failed") return "payment";
  return null;
}

export function useCheckoutPage(locale: Locale, store: StoreCard) {
  const router = useRouter();
  const cart = useCart();
  const session = useSession();
  const scenario = useMockScenario();
  // The server lets only a signed-in shopper in. Someone who signed out in
  // another tab signs in again, and comes back to this bag.
  const signInHref = routes.login(locale, routes.checkout(locale, store.slug));
  const [attempt, setAttempt] = useState<CheckoutPhase>("idle");
  const [outcome, setOutcome] = useState<CheckoutOutcome>(null);

  const currentCart = useMemo(
    () => Object.fromEntries(cart.stores.map(({ storeSlug, lines }) => [storeSlug, lines])),
    [cart.stores],
  );
  const resolved = useMemo(
    () => resolveCart(currentCart, scenario, locale),
    [currentCart, locale, scenario],
  );

  // A review state brings its own bag, written once the saved cart is read.
  useEffect(() => {
    if (!cart.hydrated || !resolved.seedState || cart.count > 0) return;
    replaceCart(resolved.seedState);
  }, [cart.count, cart.hydrated, resolved.seedState]);

  const bag = resolved.stores.find((group) => group.storeSlug === store.slug);
  const coupon = useCheckoutCoupon({
    storeSlug: store.slug,
    scenario,
    subtotalCents: bag?.totals.subtotal_cents ?? 0,
  });

  const checkout = useMemo(
    () => getCheckoutData({
      storeSlug: store.slug,
      store,
      resolved,
      scenario,
      locale,
      coupon: coupon.applied,
    }),
    [coupon.applied, locale, resolved, scenario, store],
  );

  const phase = phaseOf(scenario, attempt);
  const recipientName = session.status === "signedIn" ? session.me.name : "";
  const addressDefaults = useMemo(
    () => addressDefaultsFor(scenario, recipientName),
    [recipientName, scenario],
  );

  async function submitAddress(address: ShippingAddress) {
    if (session.status === "signedOut") {
      router.push(signInHref);
      return;
    }
    const cannotPay =
      session.status !== "signedIn" ||
      checkout.unavailable ||
      checkout.itemCount === 0 ||
      checkout.hasUnavailableItem ||
      coupon.applying;
    if (cannotPay) return;

    setAttempt("opening");
    const result = await mockStartCheckout({
      storeSlug: store.slug,
      address,
      scenario,
      couponCode: coupon.applied?.code ?? null,
      lines: checkout.lines.map(({ variantId, qty }) => ({ variantId, qty })),
    });
    if (!result.ok) {
      const answer = answerOf(result.code);
      setAttempt(answer.phase);
      setOutcome(answer.outcome);
      return;
    }
    router.push(routes.paymentResult(locale, store.slug, result.data.orderNumber));
  }

  return {
    checkout,
    scenario,
    phase,
    problem: problemOf(phase, checkout.hasUnavailableItem),
    stockIssue: phase === "stock" ? checkout.stockShortfall : null,
    locked: phase === "opening",
    // A coupon whose answer is still on its way would change the total after the order is sent.
    canSubmit:
      !checkout.unavailable &&
      checkout.itemCount > 0 &&
      !checkout.hasUnavailableItem &&
      !coupon.applying,
    // A shopper who signed out meanwhile signs in first; the review states keep the form.
    signInRequired: session.status === "signedOut" && scenario === "normal",
    signInHref,
    // The form waits for the saved cart and for who is signed in.
    ready: cart.hydrated && session.status !== "unknown",
    missingFields: scenario === "missing",
    unavailable: checkout.unavailable || outcome === "unavailable",
    emptyBag: checkout.itemCount === 0 || outcome === "empty",
    addressDefaults,
    coupon,
    submitAddress,
    editCartHref: routes.cart(locale),
    backToCartHref: routes.cart(locale),
  };
}
