"use client";

import SessionWatch from "@/app/components/global/SessionWatch";
import PaymentResultLimited from "@/app/components/website/checkout/storeSlug/return/PaymentResultLimited";
import PaymentResultOwned from "@/app/components/website/checkout/storeSlug/return/PaymentResultOwned";
import { useSession } from "@/app/hooks/global/useSession";
import { useRemoveBoughtItems } from "@/app/hooks/website/useRemoveBoughtItems";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  /** The shopper the details were sent for; null when there are none. */
  ownerId: number | null;
};

/*
  The order's own details are for the signed-in shopper who placed it: the
  server sends them to nobody else, and they go away when the shopper signs
  out or someone else signs in from another tab. Anyone else who has the address sees the payment's
  status and the order number.
*/
export default function PaymentResultPage({ locale, paymentResult, ownerId }: Props) {
  const session = useSession();
  const { outcome, orderNumber } = paymentResult;
  useRemoveBoughtItems({ outcome, orderNumber });

  const isOwner = session.status === "signedIn" && session.me.id === ownerId;
  const details = isOwner || session.status === "unknown" ? paymentResult.details : null;

  return (
    <main id="main" className="flex-1">
      {ownerId !== null && <SessionWatch userId={ownerId} />}
      {details ? (
        <PaymentResultOwned locale={locale} outcome={outcome} details={details} />
      ) : (
        <PaymentResultLimited locale={locale} paymentResult={paymentResult} session={session.status} />
      )}
    </main>
  );
}
