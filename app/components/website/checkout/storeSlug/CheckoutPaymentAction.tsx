"use client";

import { useRef } from "react";
import CheckoutPayBar from "@/app/components/website/checkout/storeSlug/CheckoutPayBar";
import CheckoutPayButton from "@/app/components/website/checkout/storeSlug/CheckoutPayButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useIsBelowViewport } from "@/app/hooks/website/useIsBelowViewport";
import type { CheckoutPhase } from "@/app/hooks/website/useCheckoutPage";
import { cn } from "@/app/lib/global/utils";

/**
 * The way to pay: the button in the summary, the small text under it, and the
 * phone's bar, which takes over while the summary's button is below the screen.
 */
export default function CheckoutPaymentAction({
  phase,
  locked,
  canSubmit,
  total,
  className,
}: {
  phase: CheckoutPhase;
  locked: boolean;
  canSubmit: boolean;
  /** The bag's total, in the money of the shopper. */
  total: string;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const actionRef = useRef<HTMLDivElement>(null);
  const actionBelow = useIsBelowViewport(actionRef);

  return (
    <>
      <div ref={actionRef} className={cn("flex flex-col gap-2", className)}>
        <CheckoutPayButton
          phase={phase}
          locked={locked}
          canSubmit={canSubmit}
          className="min-h-14 w-full"
        />
        <p className="text-center text-sm text-dusk-ink">{t.stripeReturn}</p>
      </div>
      <CheckoutPayBar
        phase={phase}
        locked={locked}
        canSubmit={canSubmit}
        total={total}
        belowViewport={actionBelow}
      />
    </>
  );
}
