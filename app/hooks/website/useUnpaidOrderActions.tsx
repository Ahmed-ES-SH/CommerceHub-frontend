"use client";

import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { usePageRestored } from "@/app/hooks/global/usePageRestored";
import type { OrderCheck } from "@/app/hooks/website/useOrderCheck";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { reloadCart } from "@/app/lib/global/shopperCart/shopperCartStore";
import { abandonOrder } from "@/app/lib/website/checkoutRequests";

/** Why the last press didn't do what it said. */
export type OrderActionNotice =
  | { kind: "continueFailed" }
  | { kind: "cancelFailed" }
  /** The demo admin can't cancel. */
  | { kind: "demoReadOnly" }
  /** Neither the cancelling nor the check after it got an answer. */
  | { kind: "cancelUnknown" }
  | { kind: "cancelWait"; seconds: number };

type RunningAction = "continue" | "cancel";

/** What to say after a failed cancelling, once the order was checked. */
const NOTICE_AFTER_CHECK: Record<OrderCheck, OrderActionNotice | null> = {
  unchanged: { kind: "cancelFailed" },
  // The page loads the order's new state and shows that.
  changed: null,
  failed: { kind: "cancelUnknown" },
};

/** The wait goes on whatever else happens, so its message stays. */
function waitOnly(notice: OrderActionNotice | null): OrderActionNotice | null {
  return notice?.kind === "cancelWait" ? notice : null;
}

/**
 * Paying for the unpaid order after all, or cancelling it. One runs at a
 * time, from the press until the shopper has left the page or can press again.
 */
export function useUnpaidOrderActions({
  orderNumber,
  paymentUrl,
  locale,
  isReloading,
  check,
  onAlreadyPaid,
}: {
  orderNumber: string;
  /** Stripe's payment page, or null when it can't be opened. */
  paymentUrl: string | null;
  locale: Locale;
  /** The order's new state is on its way. */
  isReloading: boolean;
  check: () => Promise<OrderCheck>;
  /** The payment arrived before the cancelling did. */
  onAlreadyPaid: () => void;
}) {
  const router = useRouter();
  const [running, setRunning] = useState<RunningAction | null>(null);
  const [notice, setNotice] = useState<OrderActionNotice | null>(null);
  const { secondsLeft, start: startWait } = useCooldown();
  /** The press that may still change the page. Read at once, so a second click finds it. */
  const underway = useRef<symbol | null>(null);
  const mustWait = secondsLeft > 0;

  const release = useCallback(() => {
    underway.current = null;
    setRunning(null);
    setNotice(waitOnly);
  }, []);

  // When the shopper leaves for another page of the site, Next.js only hides
  // this one. An answer that comes later must not take them away from there.
  useLayoutEffect(() => release, [release]);
  usePageRestored(release);

  function begin(action: RunningAction): symbol | null {
    if (underway.current || isReloading) return null;
    const press = Symbol(action);
    underway.current = press;
    setRunning(action);
    setNotice(waitOnly);
    return press;
  }

  function finish(next: OrderActionNotice | null) {
    release();
    if (next) setNotice(next);
  }

  async function continuePayment() {
    if (paymentUrl === null) return;
    const press = begin("continue");
    if (!press) return;
    // The page may have been open for long: the order can be paid or cancelled by now.
    const found = await check();
    if (underway.current !== press) return;
    if (found === "unchanged") window.location.assign(paymentUrl);
    else finish(found === "failed" ? { kind: "continueFailed" } : null);
  }

  async function cancelOrder() {
    if (mustWait) return;
    const press = begin("cancel");
    if (!press) return;
    const answer = await abandonOrder(orderNumber, locale);
    // The stock is free again, also for a shopper who has left the page.
    if (answer.kind === "ok") reloadCart();
    if (underway.current !== press) return;

    if (answer.kind === "ok") {
      router.push(routes.cart(locale));
    } else if (answer.kind === "refused" && answer.code === "ORDER_ALREADY_PAID") {
      finish(null);
      onAlreadyPaid();
    } else if (answer.kind === "refused" && answer.code === "DEMO_READ_ONLY") {
      finish({ kind: "demoReadOnly" });
    } else if (answer.kind === "failed" && answer.failure.kind === "tooMany") {
      startWait(answer.failure.seconds);
      finish({ kind: "cancelWait", seconds: answer.failure.seconds });
    } else {
      // Laravel may have done it although no answer came back.
      const found = await check();
      if (underway.current === press) finish(NOTICE_AFTER_CHECK[found]);
    }
  }

  return {
    running,
    isBusy: running !== null || isReloading,
    /** "Cancel this order" has to wait. */
    mustWait,
    notice: notice?.kind === "cancelWait" && !mustWait ? null : notice,
    continuePayment,
    cancelOrder,
  };
}

export type UnpaidOrderActions = ReturnType<typeof useUnpaidOrderActions>;
