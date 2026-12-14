"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { mockCancelPaymentOrder } from "@/app/helpers/website/mockCancelPaymentOrder";
import { resolveCart } from "@/app/helpers/website/resolveCart";
import { claimOrderOnce } from "@/app/helpers/website/handledOrders";
import { sampleBagsWithout } from "@/app/helpers/website/cartScenarios";
import { useCart } from "@/app/hooks/global/useCart";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { replaceCart } from "@/app/lib/global/cartStore";
import type { PaymentOutcome } from "@/app/helpers/website/paymentOutcome";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { CartState } from "@/app/lib/global/cartStore";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The page asks again every few seconds, a few times, then it stops asking. */
const POLL_INTERVAL_MS = 4000;
const POLL_LIMIT = 3;

/* The states the development switch can open (research R6). */
const MOCK_VIEWS: Partial<Record<string, PaymentOutcome>> = {
  confirmed: "confirmed",
  confirming: "confirming",
  "taking-longer": "takingLonger",
  "not-paid": "notPaid",
  expired: "expired",
  cancelled: "cancelled",
  "already-paid": "alreadyPaid",
  refunding: "refunding",
  refunded: "refunded",
  "refund-failed": "refundFailed",
};

/**
 * What the shopper's own action decided. The scenario opens the page in a
 * state; from the first action on, the shopper decides (research R6).
 * "server" hands the page back to the answer of the server.
 */
type ShopperDecision = PaymentOutcome | "server" | null;

export type CancelError = "ORDER_NOT_CANCELLABLE" | "FAILED";

/** The view the page shows: the shopper's decision, else the scenario, else the server. */
function viewOf(
  decision: ShopperDecision,
  scenario: string,
  serverOutcome: PaymentOutcome,
): PaymentOutcome {
  if (decision === "server") return serverOutcome;
  if (decision) return decision;
  return MOCK_VIEWS[scenario] ?? serverOutcome;
}

export function usePaymentResult(locale: Locale, paymentResult: PaymentResult, canSeeOrder: boolean) {
  const router = useRouter();
  const cart = useCart();
  const scenario = useMockScenario();
  const [attempts, setAttempts] = useState(0);
  /* What the shopper's own action decided, until then the scenario decides. */
  const [shopperDecision, setShopperDecision] = useState<ShopperDecision>(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState<CancelError | null>(null);
  const basketSeeded = useRef(false);
  const paidBagCleared = useRef(false);
  const previousView = useRef<PaymentOutcome | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const cartState = useMemo(
    () =>
      Object.fromEntries(
        cart.stores.map(({ storeSlug, lines }) => [storeSlug, lines]),
      ) as CartState,
    [cart.stores],
  );
  const otherBags = useMemo(
    () =>
      resolveCart(cartState, "normal", locale).stores.filter(
        (group) => group.storeSlug !== paymentResult.order.store.slug,
      ),
    [cartState, locale, paymentResult.order.store.slug],
  );

  // The server's answer leads. The page's own limit turns it into "taking
  // longer" when the payment does not come.
  const waitsForPayment = paymentResult.outcome === "confirming";
  const serverOutcome =
    waitsForPayment && attempts >= POLL_LIMIT ? "takingLonger" : paymentResult.outcome;
  const view = viewOf(shopperDecision, scenario, serverOutcome);

  // A pending order keeps asking until the limit, then it stops asking.
  useEffect(() => {
    if (view !== "confirming" || attempts >= POLL_LIMIT) return;
    const timer = setInterval(() => {
      setAttempts((current) => current + 1);
      router.refresh();
    }, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [attempts, router, view]);

  // The button the shopper pressed is gone with the old view, so the focus
  // moves to the heading of the new one.
  useEffect(() => {
    if (previousView.current && previousView.current !== view) {
      headingRef.current?.focus();
    }
    previousView.current = view;
  }, [view]);

  // The paid shop's bag leaves the cart once the order is confirmed. The
  // order's own answer decides, and each order empties a bag only once, so an
  // old paid order does not empty a bag the shopper filled since.
  useEffect(() => {
    if (paymentResult.outcome !== "confirmed" || !cart.hydrated) return;
    if (paidBagCleared.current) return;
    paidBagCleared.current = true;
    if (!claimOrderOnce(paymentResult.order.number)) return;
    cart.clearStore(paymentResult.order.store.slug);
  }, [cart, paymentResult]);

  // The review state brings the bags of the other shops, so the confirmed
  // page has something to show. Only the mock does this.
  useEffect(() => {
    if (scenario !== "confirmed") return;
    if (!cart.hydrated || cart.count > 0 || basketSeeded.current) return;
    basketSeeded.current = true;
    replaceCart(sampleBagsWithout(paymentResult.order.store.slug));
  }, [cart.count, cart.hydrated, paymentResult.order.store.slug, scenario]);

  const cancelOrder = useCallback(async () => {
    setCancelling(true);
    setCancelError(null);
    try {
      const answer = await mockCancelPaymentOrder({
        orderNumber: paymentResult.order.number,
        orderStatus: paymentResult.order.status,
        paymentStatus: paymentResult.order.payment_status,
      });
      if (!answer.ok) {
        if (answer.code === "ALREADY_PAID") {
          setShopperDecision("alreadyPaid");
        } else {
          setCancelError(answer.code);
        }
        return;
      }
      router.push(routes.cart(locale));
    } catch {
      // The order stays as it was; the shopper is told to try again.
      setCancelError("FAILED");
    } finally {
      setCancelling(false);
    }
  }, [locale, paymentResult.order, router]);

  /* The server is asked again, and the attempts start from zero. */
  const checkAgain = useCallback(() => {
    setShopperDecision("server");
    setAttempts(0);
    router.refresh();
  }, [router]);

  /* Ownership is decided on the server before this button is shown. */
  const seeOrder = useCallback(() => {
    router.push(
      canSeeOrder
        ? routes.myOrder(locale, paymentResult.order.number)
        : routes.myOrders(locale),
    );
  }, [canSeeOrder, locale, paymentResult.order.number, router]);

  return {
    view,
    otherBags,
    cancelling,
    cancelError,
    headingRef,
    cancelOrder,
    checkAgain,
    seeOrder,
  };
}
