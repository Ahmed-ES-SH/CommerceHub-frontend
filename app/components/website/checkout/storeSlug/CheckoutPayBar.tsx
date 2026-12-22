"use client";

import { useId } from "react";
import CheckoutPayButton from "@/app/components/website/checkout/storeSlug/CheckoutPayButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutPhase } from "@/app/hooks/website/useCheckoutPage";
import { cn } from "@/app/lib/global/utils";

type Props = {
  phase: CheckoutPhase;
  locked: boolean;
  /** The bag's total, in the money of the shopper. */
  total: string;
  /** The total is still the one from before the shopper's last change. */
  updating: boolean;
  /** True while the summary's own button is below the screen. */
  belowViewport: boolean | null;
};

/** The phone's way to pay: the total and the button, under the thumb. */
export default function CheckoutPayBar({ phase, locked, total, updating, belowViewport }: Props) {
  const t = useTranslation("checkout");
  const noteId = useId();
  if (belowViewport !== true) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2 border-t border-kerb-line bg-canvas-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="text-sm text-dusk-ink">{t.total}</span>
          <span aria-busy={updating} className={cn("text-lg font-bold text-night-ink", updating && "opacity-60")}>
            <bdi dir="ltr">{total}</bdi>
          </span>
        </div>
        <CheckoutPayButton
          phase={phase}
          locked={locked}
          noteId={noteId}
          className="min-h-12 shrink-0"
        />
      </div>
      <p id={noteId} className="text-center text-sm text-dusk-ink">{t.paymentNotConnected}</p>
    </div>
  );
}
