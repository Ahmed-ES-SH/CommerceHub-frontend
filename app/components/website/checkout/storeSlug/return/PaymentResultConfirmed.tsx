"use client";

import type { RefObject } from "react";
import PillLink from "@/app/components/global/PillLink";
import PaymentResultBanner from "@/app/components/website/checkout/storeSlug/return/PaymentResultBanner";
import PaymentResultFacts from "@/app/components/website/checkout/storeSlug/return/PaymentResultFacts";
import PaymentResultItems from "@/app/components/website/checkout/storeSlug/return/PaymentResultItems";
import PaymentResultOtherBags from "@/app/components/website/checkout/storeSlug/return/PaymentResultOtherBags";
import PaymentResultTotals from "@/app/components/website/checkout/storeSlug/return/PaymentResultTotals";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  otherBags: ResolvedCartStore[];
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export default function PaymentResultConfirmed({
  locale,
  paymentResult,
  otherBags,
  headingRef,
}: Props) {
  const t = useTranslation("paymentResult");

  return (
    <>
      <PaymentResultBanner
        paymentResult={paymentResult}
        locale={locale}
        headingRef={headingRef}
      />
      <div className="site-wrap flex flex-col gap-10 py-10 sm:gap-14 sm:py-14">
        <PaymentResultFacts paymentResult={paymentResult} />
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
          <PaymentResultItems paymentResult={paymentResult} />
          <PaymentResultTotals totals={paymentResult.totals} />
        </div>
        <PaymentResultOtherBags bags={otherBags} locale={locale} />
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <PillLink href={routes.cart(locale)} variant="accent" className="min-h-12 w-full sm:w-auto">
            {t.goToCart}
          </PillLink>
          <PillLink href={routes.home(locale)} variant="line" className="min-h-12 w-full sm:w-auto">
            {t.keepShopping}
          </PillLink>
        </div>
      </div>
    </>
  );
}
