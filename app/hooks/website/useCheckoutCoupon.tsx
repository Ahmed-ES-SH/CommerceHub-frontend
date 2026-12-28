"use client";

import { useState, useSyncExternalStore } from "react";
import { keepCoupon, readKeptCoupon } from "@/app/lib/global/keptCoupons";
import type { CouponRefusal, QuoteCoupon } from "@/app/lib/website/checkoutTypes";

/** The code of the last Apply until a quote has taken it, or a refused code with why. */
type Typed = {
  code: string;
  /** `bagKey` is the bag whose quote refused it, and null when paying did. */
  refusal: (CouponRefusal & { bagKey: string | null }) | null;
};

/** What came of the shopper's own Apply, Remove or payment. Never of a code that came back. */
type Outcome = { kind: "applied" | "refused" | "removed" };

/** Storage tells nobody: every change that this page makes comes with new state. */
function subscribe(): () => void {
  return () => {};
}

/**
 * The code of the bag: the one to ask the quote with, and what became of it. A
 * code is kept once a quote applies it, until it is removed, refused or used.
 */
export function useCheckoutCoupon({
  userId,
  storeSlug,
  currentKey,
}: {
  /** The signed-in shopper, or null: nothing is kept or brought back then. */
  userId: number | null;
  storeSlug: string;
  currentKey: string | null;
}) {
  // Nothing while the server renders, so the first render in the browser matches it.
  const kept = useSyncExternalStore(
    subscribe,
    () => (userId === null ? null : readKeptCoupon(userId, storeSlug)),
    () => null,
  );
  const [typed, setTyped] = useState<Typed | null>(null);
  /** A new object each time, so that the field reacts to it once. */
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  // The refused bag still asks with its code, so its totals stand. Any other goes without.
  const isDropped = typed?.refusal && typed.refusal.bagKey !== currentKey;
  const code = typed ? (isDropped ? null : typed.code) : kept;

  function keep(next: string | null) {
    if (userId !== null) keepCoupon(userId, storeSlug, next);
  }

  function dropKept(next: Typed | null, came: Outcome | null = null) {
    keep(null);
    setTyped(next);
    setOutcome(came);
  }

  /** What a quote said about the code it was asked with. */
  function onQuoted(asked: string, quoted: QuoteCoupon | null, bagKey: string) {
    const answersApply = typed !== null && typed.refusal === null;
    if (quoted?.applied) {
      keep(quoted.code);
      setTyped(null);
      if (answersApply) setOutcome({ kind: "applied" });
      return;
    }
    // An API that reads no codes sends no coupon: not applied either.
    const reason = quoted?.reason ?? "not_valid";
    const minSubtotalCents = quoted && "minSubtotalCents" in quoted ? quoted.minSubtotalCents : null;
    dropKept(
      { code: asked, refusal: { reason, minSubtotalCents, bagKey } },
      answersApply ? { kind: "refused" } : null,
    );
  }

  return {
    /** What to ask the quote with. */
    code,
    /** The kept code, priced or being priced again. */
    inUse: typed ? null : kept,
    typedCode: typed?.code ?? null,
    refusal: typed?.refusal ?? null,
    isPending: typed !== null && typed.refusal === null,
    outcome,
    apply: (next: string) => dropKept({ code: next, refusal: null }),
    remove: () => dropKept(null, { kind: "removed" }),
    /** An order of the store is paid, so the code is done with. */
    forget: () => dropKept(null),
    onQuoted,
    refusedAtPayment(paid: string, { reason, minSubtotalCents }: CouponRefusal) {
      dropKept({ code: paid, refusal: { reason, minSubtotalCents, bagKey: null } }, { kind: "refused" });
    },
  };
}
