"use client";

import { useEffect } from "react";
import PaymentResultConfirmed from "@/app/components/website/checkout/storeSlug/return/PaymentResultConfirmed";
import PaymentResultStatePanel from "@/app/components/website/checkout/storeSlug/return/PaymentResultStatePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { usePaymentResult } from "@/app/hooks/website/usePaymentResult";
import { keepCoupon } from "@/app/lib/global/keptCoupons";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = { locale: Locale; result: PaymentResult; buyerId: number };

/** The payment result for the shopper who placed the order. */
export default function PaymentResultOwned({ locale, result, buyerId }: Props) {
  const t = useTranslation("paymentResult");
  const { view, actions, headingRef, checkAgain, seeOrder } = usePaymentResult(locale, result);

  // A paid order has had its coupon: checkout doesn't bring the code back (plan 11, D4).
  const isPaid = view === "confirmed" || view === "alreadyPaid";
  const storeSlug = result.store.slug;
  useEffect(() => {
    if (isPaid) keepCoupon(buyerId, storeSlug, null);
  }, [isPaid, buyerId, storeSlug]);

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
