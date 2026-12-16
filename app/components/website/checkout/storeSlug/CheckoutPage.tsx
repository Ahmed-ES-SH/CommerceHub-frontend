"use client";

import CheckoutAddressForm from "@/app/components/website/checkout/storeSlug/CheckoutAddressForm";
import CheckoutCartCombinedNotice from "@/app/components/website/checkout/storeSlug/CheckoutCartCombinedNotice";
import CheckoutCouponField from "@/app/components/website/checkout/storeSlug/CheckoutCouponField";
import CheckoutDemoNotice from "@/app/components/website/checkout/storeSlug/CheckoutDemoNotice";
import CheckoutEmptyBag from "@/app/components/website/checkout/storeSlug/CheckoutEmptyBag";
import CheckoutHeader from "@/app/components/website/checkout/storeSlug/CheckoutHeader";
import CheckoutLoading from "@/app/components/website/checkout/storeSlug/CheckoutLoading";
import CheckoutNextSteps from "@/app/components/website/checkout/storeSlug/CheckoutNextSteps";
import CheckoutOrderSummary from "@/app/components/website/checkout/storeSlug/CheckoutOrderSummary";
import CheckoutPaymentAction from "@/app/components/website/checkout/storeSlug/CheckoutPaymentAction";
import CheckoutProblems from "@/app/components/website/checkout/storeSlug/CheckoutProblems";
import CheckoutSignIn from "@/app/components/website/checkout/storeSlug/CheckoutSignIn";
import CheckoutTotals from "@/app/components/website/checkout/storeSlug/CheckoutTotals";
import CheckoutUnavailableState from "@/app/components/website/checkout/storeSlug/CheckoutUnavailableState";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useCheckoutPage } from "@/app/hooks/website/useCheckoutPage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function CheckoutPage({
  locale,
  store,
}: {
  locale: Locale;
  store: StoreCard;
}) {
  const t = useTranslation("checkout");
  const page = useCheckoutPage(locale, store);
  const { checkout } = page;
  const formSlot = "order-2 lg:col-start-1 lg:row-start-1";

  return (
    <main id="main" className="flex-1">
      <CheckoutHeader storeName={store.name} backHref={page.backToCartHref} />

      <div className="site-wrap pt-12 pb-12">
        {page.scenario === "merged" && (
          <CheckoutCartCombinedNotice adjustments={checkout.cartCombined} className="mb-8 lg:mb-10" />
        )}
        {page.unavailable ? (
          <CheckoutUnavailableState
            heading={(
              <h2 className="text-headline font-bold text-night-ink">
                {richMessage(t.unavailableTitle, { store: <bdi>{store.name}</bdi> })}
              </h2>
            )}
            backHref={page.backToCartHref}
          />
        ) : !page.ready ? (
          <CheckoutLoading />
        ) : page.emptyBag ? (
          <CheckoutEmptyBag backHref={page.backToCartHref} />
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_480px] lg:grid-rows-[auto_auto_1fr]">
            {page.signInRequired ? (
              <CheckoutSignIn signInHref={page.signInHref} className={formSlot} />
            ) : (
              <CheckoutAddressForm
                defaults={page.addressDefaults}
                missingFields={page.missingFields}
                locked={page.locked}
                onSubmit={page.submitAddress}
                className={formSlot}
              />
            )}
            <CheckoutNextSteps
              storeName={store.name}
              stacked={page.signInRequired}
              className="order-3 lg:col-start-1 lg:row-start-2"
            />
            <CheckoutOrderSummary
              checkout={checkout}
              locale={locale}
              editCartHref={page.editCartHref}
              className="lg:col-start-2 lg:row-start-1 lg:row-span-3"
            >
              <CheckoutCouponField
                coupon={page.coupon}
                locked={page.locked}
                storeName={store.name}
                locale={locale}
                className="order-4"
              />
              <CheckoutTotals totals={checkout.totals} className="order-5" />
              <CheckoutProblems
                problem={page.problem}
                stockIssue={page.stockIssue}
                editCartHref={page.editCartHref}
                className="order-6"
              />
              {!page.signInRequired && (
                <CheckoutPaymentAction
                  phase={page.phase}
                  locked={page.locked}
                  canSubmit={page.canSubmit}
                  total={checkout.totals.total}
                  className="order-7"
                />
              )}
            </CheckoutOrderSummary>
            <CheckoutDemoNotice className="order-8 lg:col-start-1 lg:row-start-3" />
          </div>
        )}
      </div>
    </main>
  );
}
