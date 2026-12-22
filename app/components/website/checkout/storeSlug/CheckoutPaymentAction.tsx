"use client";

import { useId, useRef } from "react";
import CheckoutPayBar from "@/app/components/website/checkout/storeSlug/CheckoutPayBar";
import CheckoutPayButton from "@/app/components/website/checkout/storeSlug/CheckoutPayButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useIsBelowViewport } from "@/app/hooks/website/useIsBelowViewport";
import type { CheckoutPhase } from "@/app/hooks/website/useCheckoutPage";
import { cn } from "@/app/lib/global/utils";

/**
 * The way to pay: the button in the summary, the text that says why it is off,
 * and the phone's bar, which takes over while the summary's button is below
 * the screen.
 */
export default function CheckoutPaymentAction({
  phase,
  locked,
  total,
  updating,
  className,
}: {
  phase: CheckoutPhase;
  locked: boolean;
  /** The bag's total, in the money of the shopper. */
  total: string;
  /** The total is still the one from before the shopper's last change. */
  updating: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const actionRef = useRef<HTMLDivElement>(null);
  const actionBelow = useIsBelowViewport(actionRef);
  const noteId = useId();

  return (
    <>
      <div ref={actionRef} className={cn("flex flex-col gap-2", className)}>
        <CheckoutPayButton
          phase={phase}
          locked={locked}
          noteId={noteId}
          className="min-h-14 w-full"
        />
        <p id={noteId} className="text-center text-sm text-dusk-ink">{t.paymentNotConnected}</p>
      </div>
      <CheckoutPayBar
        phase={phase}
        locked={locked}
        total={total}
        updating={updating}
        belowViewport={actionBelow}
      />
    </>
  );
}
