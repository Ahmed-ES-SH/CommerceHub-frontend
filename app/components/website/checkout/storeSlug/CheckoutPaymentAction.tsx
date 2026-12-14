"use client";

import { LoaderCircle } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutPhase } from "@/app/hooks/website/useCheckoutPage";
import { cn } from "@/app/lib/global/utils";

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

/** The way to pay, and the small texts under it. */
export default function CheckoutPaymentAction({
  phase,
  locked,
  canSubmit,
  signInRequired,
  signInHref,
  sessionUnknown,
  className,
}: {
  phase: CheckoutPhase;
  locked: boolean;
  canSubmit: boolean;
  signInRequired: boolean;
  /** Where the shopper signs in, to come back to this checkout. */
  signInHref: string;
  sessionUnknown: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const label = paymentLabel(phase, locked, t);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {signInRequired ? (
        <PillLink href={signInHref} variant="accent" className="min-h-14 w-full">
          {t.signInToContinue}
        </PillLink>
      ) : (
        <PillButton
          type="submit"
          form="checkout-address-form"
          variant="accent"
          disabled={!canSubmit || locked}
          className="min-h-14 w-full"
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
      )}
      <p className="text-center text-sm text-dusk-ink">{t.stripeReturn}</p>
      {signInRequired && <p className="text-center text-sm text-dusk-ink">{t.signInFirst}</p>}
      {sessionUnknown && <p className="text-center text-sm text-dusk-ink">{t.checkingSession}</p>}
    </div>
  );
}
