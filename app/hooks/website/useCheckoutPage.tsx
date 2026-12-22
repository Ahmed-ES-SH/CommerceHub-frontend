"use client";

import { useMemo } from "react";
import { getCheckoutData } from "@/app/helpers/website/getCheckoutData";
import { sampleBagsFor } from "@/app/helpers/website/sampleBags";
import { addressDefaultsFor } from "@/app/helpers/website/sampleAddress";
import { useCheckoutCoupon } from "@/app/hooks/website/useCheckoutCoupon";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import type { CartStore } from "@/app/lib/global/cartTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { CartView } from "@/app/lib/global/shopperCart/shopperCartTypes";

export type CheckoutPhase = "idle" | "opening" | "failed" | "stock";

/** What the shopper cannot pay for, and what the page says about it. */
export type CheckoutProblem =
  | { kind: "soldOut" }
  | {
      kind: "stock";
      productName: string;
      available: number;
      /** The stock ran out while the shopper was paying, so the page says that nothing was charged. */
      triedToPay: boolean;
    }
  | { kind: "payment" };

/** What stands under the awning. "open" is the bag with its form. */
type CheckoutView = "loading" | "failed" | "unavailable" | "empty" | "open";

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
function problemOf(phase: CheckoutPhase, bag: CartStore | undefined): CheckoutProblem | null {
  const items = bag?.items ?? [];
  if (items.some((item) => item.available <= 0)) return { kind: "soldOut" };
  const short = items.find((item) => item.available < item.quantity);
  if (short) {
    return {
      kind: "stock",
      productName: short.productName,
      available: short.available,
      triedToPay: phase === "stock",
    };
  }
  return phase === "failed" ? { kind: "payment" } : null;
}

/** A bag is only called empty once the cart is there: a guest cart may still be on its way into it. */
function viewOf(cartStatus: CartView["status"], bag: CartStore | undefined): CheckoutView {
  if (bag) return bag.canSell ? "open" : "unavailable";
  return cartStatus === "ready" ? "empty" : cartStatus;
}

export function useCheckoutPage(locale: Locale, store: StoreCard) {
  const cart = useShopperCartBags();
  const session = useSession();
  const scenario = useMockScenario();
  // The server lets only a signed-in shopper in. Someone who signed out in
  // another tab signs in again, and comes back to this bag.
  const signInHref = routes.login(locale, routes.checkout(locale, store.slug));

  // A review state shows its own sample bag, whatever the shopper's cart holds.
  const sampleBags = useMemo(() => sampleBagsFor(scenario), [scenario]);
  const isSample = sampleBags !== null;
  const shopperBag = cart.stores.find((group) => group.store.slug === store.slug);
  const bag = isSample ? sampleBags.find((group) => group.store.slug === store.slug) : shopperBag;

  const coupon = useCheckoutCoupon({
    storeSlug: store.slug,
    scenario,
    subtotalCents: bag?.subtotalCents ?? 0,
  });

  const checkout = useMemo(
    () => getCheckoutData({ store, bag, locale, coupon: coupon.applied }),
    [bag, coupon.applied, locale, store],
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
    isSample,
    // The form also waits for who is signed in: it starts with their name.
    view: session.status === "unknown" ? "loading" : viewOf(isSample ? "ready" : cart.status, bag),
    phase,
    problem: problemOf(phase, bag),
    /** The totals are still the ones from before the shopper's last change. */
    updating: !isSample && shopperBag?.updating === true,
    locked: phase === "opening",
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
