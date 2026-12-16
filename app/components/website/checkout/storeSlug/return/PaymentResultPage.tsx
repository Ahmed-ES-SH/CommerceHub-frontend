"use client";

import PaymentResultLimited from "@/app/components/website/checkout/storeSlug/return/PaymentResultLimited";
import PaymentResultOwned from "@/app/components/website/checkout/storeSlug/return/PaymentResultOwned";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import { useRemoveBoughtItems } from "@/app/hooks/website/useRemoveBoughtItems";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
};

/*
  The order's own details are for the signed-in shopper who placed it, and for
  the review states (development only). Anyone else who has the address sees
  the payment's status and the order number.
*/
export default function PaymentResultPage({ locale, paymentResult }: Props) {
  const session = useSession();
  const scenario = useMockScenario();
  const { outcome, orderNumber } = paymentResult;
  useRemoveBoughtItems({ outcome, orderNumber });

  const maySeeDetails = session.status === "signedIn" || scenario !== "normal";
  const details = maySeeDetails ? paymentResult.details : null;

  return (
    <main id="main" className="flex-1">
      {details ? (
        <PaymentResultOwned locale={locale} outcome={outcome} details={details} />
      ) : (
        <PaymentResultLimited locale={locale} paymentResult={paymentResult} session={session.status} />
      )}
    </main>
  );
}
