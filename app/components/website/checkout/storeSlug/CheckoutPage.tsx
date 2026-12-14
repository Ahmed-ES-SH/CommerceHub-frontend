"use client";

import CheckoutAddressForm from "@/app/components/website/checkout/storeSlug/CheckoutAddressForm";
import CheckoutCartCombinedNotice from "@/app/components/website/checkout/storeSlug/CheckoutCartCombinedNotice";
import CheckoutCouponField from "@/app/components/website/checkout/storeSlug/CheckoutCouponField";
import CheckoutEmptyBag from "@/app/components/website/checkout/storeSlug/CheckoutEmptyBag";
import CheckoutHeader from "@/app/components/website/checkout/storeSlug/CheckoutHeader";
import CheckoutLoading from "@/app/components/website/checkout/storeSlug/CheckoutLoading";
import CheckoutNextSteps from "@/app/components/website/checkout/storeSlug/CheckoutNextSteps";
import CheckoutOrderSummary from "@/app/components/website/checkout/storeSlug/CheckoutOrderSummary";
import CheckoutPaymentAction from "@/app/components/website/checkout/storeSlug/CheckoutPaymentAction";
import CheckoutProblems from "@/app/components/website/checkout/storeSlug/CheckoutProblems";
import CheckoutTotals from "@/app/components/website/checkout/storeSlug/CheckoutTotals";
import CheckoutUnavailableState from "@/app/components/website/checkout/storeSlug/CheckoutUnavailableState";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useCheckoutPage } from "@/app/hooks/website/useCheckoutPage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  Coupons land in a later release (build notes 3). The field is written and
  waits for it; in development a ?mock=coupon name shows it.
*/
const COUPONS_ENABLED = false;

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

  return (
    <main id="main" className="flex-1">
      <CheckoutHeader storeName={store.name} backHref={page.backToCartHref} />

      <div className="site-wrap py-8 sm:py-12">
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
        ) : !page.hydrated ? (
          <CheckoutLoading />
        ) : page.emptyBag ? (
          <CheckoutEmptyBag backHref={page.backToCartHref} />
        ) : (
          <div
            className={cn(
              "grid grid-cols-1 items-start gap-8",
              "lg:grid-cols-[minmax(0,1fr)_480px] lg:items-stretch lg:gap-10",
            )}
          >
            <CheckoutAddressForm
              defaults={page.addressDefaults}
              missingFields={page.missingFields}
              locked={page.locked}
              onSubmit={page.submitAddress}
              className="order-2 lg:col-start-1 lg:row-start-1"
            />
            <CheckoutNextSteps
              storeName={store.name}
              className="order-3 lg:col-start-1 lg:row-start-2 lg:self-start"
            />
            <CheckoutOrderSummary
              checkout={checkout}
              locale={locale}
              editCartHref={page.editCartHref}
              className="lg:col-start-2 lg:row-start-1 lg:row-span-2"
            >
              {(COUPONS_ENABLED || page.couponVisible) && (
                <CheckoutCouponField
                  coupon={page.coupon}
                  error={page.couponError}
                  applying={page.applyingCoupon}
                  storeName={store.name}
                  locale={locale}
                  onApply={page.applyCoupon}
                  onRemove={page.removeCoupon}
                  className="order-4"
                />
              )}
              <CheckoutTotals totals={checkout.totals} className="order-5" />
              <CheckoutProblems
                problem={page.problem}
                stockIssue={page.stockIssue}
                editCartHref={page.editCartHref}
                className="order-6"
              />
              <CheckoutPaymentAction
                phase={page.phase}
                locked={page.locked}
                canSubmit={page.canSubmit}
                signInRequired={page.signInRequired}
                signInHref={page.signInHref}
                sessionUnknown={page.sessionUnknown}
                className="order-7"
              />
            </CheckoutOrderSummary>
          </div>
        )}
      </div>
    </main>
  );
}
