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
import type { PaymentOrderDetails } from "@/app/helpers/website/getPaymentResult";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type Props = {
  locale: Locale;
  details: PaymentOrderDetails;
  otherBags: ResolvedCartStore[];
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export default function PaymentResultConfirmed({ locale, details, otherBags, headingRef }: Props) {
  const t = useTranslation("paymentResult");
  const hasOtherBags = otherBags.length > 0;

  return (
    <>
      <PaymentResultBanner details={details} headingRef={headingRef} />
      <div className="site-wrap flex flex-col gap-8 pt-12 pb-12">
        <PaymentResultFacts order={details.order} placedOn={details.placedOn} />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
          <PaymentResultItems details={details} />
          <PaymentResultTotals locale={locale} orderNumber={details.order.number} totals={details.totals} />
        </div>
        <PaymentResultNextSteps storeName={details.order.store.name} />
        <div
          className={cn(
            "grid gap-6 print:hidden",
            hasOtherBags && "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end",
          )}
        >
          {hasOtherBags && <PaymentResultOtherBags bags={otherBags} locale={locale} />}
          <div className="flex flex-col gap-3 sm:flex-row">
            {hasOtherBags && (
              <PillLink href={routes.cart(locale)} variant="accent" className="min-h-12">
                {t.goToCart}
              </PillLink>
            )}
            <PillLink
              href={routes.home(locale)}
              variant={hasOtherBags ? "line" : "accent"}
              className="min-h-12"
            >
              {t.keepShopping}
            </PillLink>
          </div>
        </div>
      </div>
    </>
  );
}
