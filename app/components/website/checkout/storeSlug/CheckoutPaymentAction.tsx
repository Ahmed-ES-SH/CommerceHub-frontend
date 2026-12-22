"use client";

import { useId, useRef } from "react";
import CheckoutPayBar from "@/app/components/website/checkout/storeSlug/CheckoutPayBar";
import CheckoutPayButton from "@/app/components/website/checkout/storeSlug/CheckoutPayButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useIsBelowViewport } from "@/app/hooks/website/useIsBelowViewport";
import { cn } from "@/app/lib/global/utils";

/**
 * The way to pay: the button in the summary, and the phone's bar, which takes
 * over while the summary's button is below the screen.
 */
export default function CheckoutPaymentAction({
  formId,
  canPay,
  locked,
  isRetry,
  isPreview,
  total,
  updating,
  className,
}: {
  /** The address form, which the button submits. */
  formId: string;
  canPay: boolean;
  /** The payment page is opening. */
  locked: boolean;
  /** The last try didn't open the payment page. */
  isRetry: boolean;
  /** A review state: nothing can be paid for, and the page says so. */
  isPreview: boolean;
  /** The bag's total, in the money of the shopper, or null while nobody knows it. */
  total: string | null;
  /** A newer total is on its way. */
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
          formId={formId}
          canPay={canPay}
          locked={locked}
          isRetry={isRetry}
          noteId={isPreview ? noteId : undefined}
          className="min-h-14 w-full"
        />
        {isPreview && <p id={noteId} className="text-center text-sm text-dusk-ink">{t.previewOnly}</p>}
        <p role="status" className="sr-only">{locked && t.openingPayment}</p>
      </div>
      <CheckoutPayBar
        formId={formId}
        canPay={canPay}
        locked={locked}
        isRetry={isRetry}
        isPreview={isPreview}
        total={total}
        updating={updating}
        belowViewport={actionBelow}
      />
    </>
  );
}
