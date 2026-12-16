"use client";

import PaymentResultConfirmed from "@/app/components/website/checkout/storeSlug/return/PaymentResultConfirmed";
import PaymentResultStatePanel from "@/app/components/website/checkout/storeSlug/return/PaymentResultStatePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { usePaymentResult } from "@/app/hooks/website/usePaymentResult";
import type { PaymentOrderDetails } from "@/app/helpers/website/getPaymentResult";
import type { PaymentOutcome } from "@/app/helpers/website/paymentOutcome";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  outcome: PaymentOutcome;
  details: PaymentOrderDetails;
};

/** The payment result for the shopper who placed the order. */
export default function PaymentResultOwned({ locale, outcome, details }: Props) {
  const t = useTranslation("paymentResult");
  const page = usePaymentResult(locale, outcome, details);

  return (
    <>
      {/* The announcement follows the view, so it always says what is shown. */}
      <div className="sr-only" role="status" aria-live="polite">
        {t.states[page.view].title}
      </div>
      {page.view === "confirmed" ? (
        <PaymentResultConfirmed
          locale={locale}
          details={details}
          otherBags={page.otherBags}
          headingRef={page.headingRef}
        />
      ) : (
        <PaymentResultStatePanel
          locale={locale}
          details={details}
          view={page.view}
          cancelling={page.cancelling}
          cancelError={page.cancelError}
          headingRef={page.headingRef}
          onCancel={page.cancelOrder}
          onCheckAgain={page.checkAgain}
          onSeeOrder={page.seeOrder}
        />
      )}
    </>
  );
}
