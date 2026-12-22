"use client";

import { LoaderCircle } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutPhase } from "@/app/hooks/website/useCheckoutPage";

type PaymentTexts = {
  continuePayment: string;
  tryAgain: string;
  openingPayment: string;
};

/** What the button says: the page is opening, or the payment has to be tried again. */
function paymentLabel(phase: CheckoutPhase, locked: boolean, t: PaymentTexts): string {
  if (locked) return t.openingPayment;
  return phase === "idle" ? t.continuePayment : t.tryAgain;
}

/**
 * The way to pay, in the summary and in the phone's bar. Paying is off until
 * plan 04 connects it, so the button is always disabled and points to the text
 * that says so.
 */
export default function CheckoutPayButton({
  phase,
  locked,
  noteId,
  className,
}: {
  phase: CheckoutPhase;
  locked: boolean;
  /** The id of the visible text that says why the button is off. */
  noteId: string;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const label = paymentLabel(phase, locked, t);

  return (
    <PillButton
      type="submit"
      form="checkout-address-form"
      variant="accent"
      disabled
      aria-describedby={noteId}
      className={className}
    >
      {locked ? (
        <span className="inline-flex items-center gap-2">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          {label}
        </span>
      ) : (
        label
      )}
    </PillButton>
  );
}
