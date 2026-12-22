"use client";

import { useId } from "react";
import CheckoutPayButton from "@/app/components/website/checkout/storeSlug/CheckoutPayButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

type Props = {
  /** The address form, which the button submits. */
  formId: string;
  canPay: boolean;
  /** The payment page is opening. */
  locked: boolean;
  /** The last try didn't open the payment page. */
  isRetry: boolean;
  /** A review state: nothing can be paid for, and the bar says so. */
  isPreview: boolean;
  /** The bag's total, in the money of the shopper, or null while nobody knows it. */
  total: string | null;
  /** A newer total is on its way. */
  updating: boolean;
  /** True while the summary's own button is below the screen. */
  belowViewport: boolean | null;
};

/** The phone's way to pay: the total and the button, under the thumb. */
export default function CheckoutPayBar({
  formId,
  canPay,
  locked,
  isRetry,
  isPreview,
  total,
  updating,
  belowViewport,
}: Props) {
  const t = useTranslation("checkout");
  const noteId = useId();
  if (belowViewport !== true) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2 border-t border-kerb-line bg-canvas-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex items-center justify-between gap-3">
        {total !== null && (
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="text-sm text-dusk-ink">{t.total}</span>
            <span aria-busy={updating} className={cn("text-lg font-bold text-night-ink", updating && "opacity-60")}>
              <bdi dir="ltr">{total}</bdi>
            </span>
          </div>
        )}
        <CheckoutPayButton
          formId={formId}
          canPay={canPay}
          locked={locked}
          isRetry={isRetry}
          noteId={isPreview ? noteId : undefined}
          className={cn("min-h-12 shrink-0", total === null && "flex-1")}
        />
      </div>
      {isPreview && <p id={noteId} className="text-center text-sm text-dusk-ink">{t.previewOnly}</p>}
    </div>
  );
}
