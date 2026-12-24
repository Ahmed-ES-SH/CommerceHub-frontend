"use client";

import type { RefObject } from "react";
import PillLink from "@/app/components/global/PillLink";
import PaymentResultBanner from "@/app/components/website/checkout/storeSlug/return/PaymentResultBanner";
import PaymentResultFacts from "@/app/components/website/checkout/storeSlug/return/PaymentResultFacts";
import PaymentResultItems from "@/app/components/website/checkout/storeSlug/return/PaymentResultItems";
import PaymentResultNextSteps from "@/app/components/website/checkout/storeSlug/return/PaymentResultNextSteps";
import PaymentResultOtherBags from "@/app/components/website/checkout/storeSlug/return/PaymentResultOtherBags";
import PaymentResultTotals from "@/app/components/website/checkout/storeSlug/return/PaymentResultTotals";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useBagsAfterPurchase } from "@/app/hooks/website/useBagsAfterPurchase";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = {
  locale: Locale;
  result: PaymentResult;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export default function PaymentResultConfirmed({ locale, result, headingRef }: Props) {
  const t = useTranslation("paymentResult");
  const bags = useBagsAfterPurchase(result.store.slug);
  const hasBags = bags.length > 0;

  return (
    <>
      <PaymentResultBanner result={result} headingRef={headingRef} />
      <div className="site-wrap flex flex-col gap-8 pt-12 pb-12">
        <PaymentResultFacts locale={locale} result={result} />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
          <PaymentResultItems result={result} />
          <PaymentResultTotals totals={result.totals} />
        </div>
        <PaymentResultNextSteps storeName={result.store.name} />
        <div
          className={cn(
            "grid gap-6 print:hidden",
            hasBags && "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end",
          )}
        >
          {hasBags && <PaymentResultOtherBags bags={bags} locale={locale} />}
          <div className="flex flex-col gap-3 sm:flex-row">
            {hasBags && (
              <PillLink href={routes.cart(locale)} variant="accent" className="min-h-12">
                {t.goToCart}
              </PillLink>
            )}
            <PillLink
              href={routes.home(locale)}
              variant={hasBags ? "line" : "accent"}
              className="min-h-12"
            >
              {t.keepShopping}
            </PillLink>
            <PillLink href={routes.myOrder(locale, result.orderNumber)} variant="line" className="min-h-12">
              {t.viewOrder}
            </PillLink>
          </div>
        </div>
      </div>
    </>
  );
}
