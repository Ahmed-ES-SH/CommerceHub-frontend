"use client";

import { LoaderCircle } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/**
 * The way to pay, in the summary and in the phone's bar. Both are the address
 * form's submit buttons: while they are off, Enter in a field does nothing.
 */
export default function CheckoutPayButton({
  formId,
  canPay,
  locked,
  isRetry,
  className,
}: {
  /** The address form, which the button submits. */
  formId: string;
  canPay: boolean;
  /** The payment page is opening. */
  locked: boolean;
  /** The last try didn't open the payment page. */
  isRetry: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");

  return (
    <PillButton
      type="submit"
      form={formId}
      variant="accent"
      disabled={!canPay}
      className={className}
    >
      {locked ? (
        <span className="inline-flex items-center gap-2">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          {t.openingPayment}
        </span>
      ) : isRetry ? (
        t.tryAgain
      ) : (
        t.continuePayment
      )}
    </PillButton>
  );
}
