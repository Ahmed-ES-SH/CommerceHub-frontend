"use client";

import SessionWatch from "@/app/components/global/SessionWatch";
import PaymentResultOwned from "@/app/components/website/checkout/storeSlug/return/PaymentResultOwned";
import { useSession } from "@/app/hooks/global/useSession";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = {
  locale: Locale;
  result: PaymentResult;
  /** The shopper who placed the order: the server sent it for them. */
  buyerId: number;
};

/*
  Only the buyer sees the order. It goes away at once when they sign out or
  someone else signs in from another tab; SessionWatch then loads the page
  again, and the server decides what this visitor may see.
*/
export default function PaymentResultPage({ locale, result, buyerId }: Props) {
  const session = useSession();
  const isSomeoneElse =
    session.status === "signedOut" || (session.status === "signedIn" && session.me.id !== buyerId);

  return (
    <main id="main" className="flex-1">
      <SessionWatch userId={buyerId} />
      {!isSomeoneElse && <PaymentResultOwned locale={locale} result={result} buyerId={buyerId} />}
    </main>
  );
}
