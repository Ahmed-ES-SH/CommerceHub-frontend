"use client";

import { useMemo } from "react";
import { getCheckoutData } from "@/app/helpers/website/getCheckoutData";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { addressDefaultsFor } from "@/app/helpers/website/sampleAddress";
import { useCheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useCart } from "@/app/hooks/global/useCart";
import { useSession } from "@/app/hooks/global/useSession";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type CheckoutPhase = "idle" | "opening" | "failed" | "stock";

/** What the shopper cannot pay for, and what the page says about it. */
export type CheckoutProblem = "soldOut" | "stock" | "payment" | null;

/* Paying is off until plan 04, so only a review state takes the page out of idle (research R6). */
const SCENARIO_PHASES: Partial<Record<string, CheckoutPhase>> = {
  "payment-failed": "failed",
  "opening-payment": "opening",
  "not-enough-stock": "stock",
};

/** Coupons come later (plan 11): only their review states show the field. */
function isCouponScenario(scenario: string): boolean {
  return scenario === "coupon" || scenario.startsWith("coupon-");
}

/** The problem the page tells the shopper about, the first one that applies. */
function problemOf(phase: CheckoutPhase, hasUnavailableItem: boolean): CheckoutProblem {
  if (hasUnavailableItem) return "soldOut";
  if (phase === "stock") return "stock";
  if (phase === "failed") return "payment";
  return null;
}

export function useCheckoutPage(locale: Locale, store: StoreCard) {
  const cart = useCart();
  const session = useSession();
  const scenario = useMockScenario();
  // The server lets only a signed-in shopper in. Someone who signed out in
  // another tab signs in again, and comes back to this bag.
  const signInHref = routes.login(locale, routes.checkout(locale, store.slug));

  const currentCart = useMemo(
    () => Object.fromEntries(cart.stores.map(({ storeSlug, lines }) => [storeSlug, lines])),
    [cart.stores],
  );
  const resolved = useMemo(
    () => resolveCart(currentCart, scenario, locale),
    [currentCart, locale, scenario],
  );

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

  const phase = SCENARIO_PHASES[scenario] ?? "idle";
  const recipientName = session.status === "signedIn" ? session.me.name : "";
  const addressDefaults = useMemo(
    () => addressDefaultsFor(scenario, recipientName),
    [recipientName, scenario],
  );

  return {
    checkout,
    scenario,
    phase,
    problem: problemOf(phase, checkout.hasUnavailableItem),
    stockIssue: phase === "stock" ? checkout.stockShortfall : null,
    locked: phase === "opening",
    showsCoupon: isCouponScenario(scenario),
    // A shopper who signed out meanwhile signs in first; the review states keep the form.
    signInRequired: session.status === "signedOut" && scenario === "normal",
    signInHref,
    // The form waits for the saved cart and for who is signed in.
    ready: cart.hydrated && session.status !== "unknown",
    missingFields: scenario === "missing",
    unavailable: checkout.unavailable,
    emptyBag: checkout.itemCount === 0,
    addressDefaults,
    coupon,
    editCartHref: routes.cart(locale),
    backToCartHref: routes.cart(locale),
  };
}
