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

/** The way to pay, in the summary and in the phone's bar. */
export default function CheckoutPayButton({
  phase,
  locked,
  canSubmit,
  className,
}: {
  phase: CheckoutPhase;
  locked: boolean;
  canSubmit: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const label = paymentLabel(phase, locked, t);

  return (
    <PillButton
      type="submit"
      form="checkout-address-form"
      variant="accent"
      disabled={!canSubmit || locked}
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
