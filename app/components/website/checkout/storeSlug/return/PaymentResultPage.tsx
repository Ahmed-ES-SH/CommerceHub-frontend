"use client";

import PaymentResultConfirmed from "@/app/components/website/checkout/storeSlug/return/PaymentResultConfirmed";
import PaymentResultStatePanel from "@/app/components/website/checkout/storeSlug/return/PaymentResultStatePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { usePaymentResult } from "@/app/hooks/website/usePaymentResult";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  canSeeOrder: boolean;
};

export default function PaymentResultPage({ locale, paymentResult, canSeeOrder }: Props) {
  const t = useTranslation("paymentResult");
  const page = usePaymentResult(locale, paymentResult, canSeeOrder);

  return (
    <main id="main" className="flex-1">
      {/* The announcement follows the view, so it always says what is shown. */}
      <div className="sr-only" role="status" aria-live="polite">
        {t.states[page.view].title}
      </div>
      {page.view === "confirmed" ? (
        <PaymentResultConfirmed
          locale={locale}
          paymentResult={paymentResult}
          otherBags={page.otherBags}
          headingRef={page.headingRef}
        />
      ) : (
        <PaymentResultStatePanel
          locale={locale}
          paymentResult={paymentResult}
          view={page.view}
          cancelling={page.cancelling}
          cancelError={page.cancelError}
          headingRef={page.headingRef}
          onCancel={page.cancelOrder}
          onCheckAgain={page.checkAgain}
          onSeeOrder={page.seeOrder}
        />
      )}
    </main>
  );
}
