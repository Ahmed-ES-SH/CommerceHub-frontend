"use client";

import PaymentResultConfirmed from "@/app/components/website/checkout/storeSlug/return/PaymentResultConfirmed";
import PaymentResultStatePanel from "@/app/components/website/checkout/storeSlug/return/PaymentResultStatePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { usePaymentResult } from "@/app/hooks/website/usePaymentResult";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

/** The payment result for the shopper who placed the order. */
export default function PaymentResultOwned({ locale, result }: { locale: Locale; result: PaymentResult }) {
  const t = useTranslation("paymentResult");
  const { view, actions, headingRef, checkAgain, seeOrder } = usePaymentResult(locale, result);

  return (
    <>
      {/* The announcement follows the view, so it always says what is shown. */}
      <div className="sr-only" role="status" aria-live="polite">
        {t.states[view].title}
      </div>
      {view === "confirmed" ? (
        <PaymentResultConfirmed locale={locale} result={result} headingRef={headingRef} />
      ) : (
        <PaymentResultStatePanel
          locale={locale}
          result={result}
          view={view}
          actions={actions}
          headingRef={headingRef}
          onCheckAgain={checkAgain}
          onSeeOrder={seeOrder}
        />
      )}
    </>
  );
}
