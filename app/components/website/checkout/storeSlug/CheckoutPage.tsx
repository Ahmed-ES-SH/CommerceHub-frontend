"use client";

import { useId } from "react";
import LoadError from "@/app/components/global/LoadError";
import CheckoutAddressForm from "@/app/components/website/checkout/storeSlug/CheckoutAddressForm";
import CheckoutCartCombinedNotice from "@/app/components/website/checkout/storeSlug/CheckoutCartCombinedNotice";
import CheckoutCouponField from "@/app/components/website/checkout/storeSlug/CheckoutCouponField";
import CheckoutDemoNotice from "@/app/components/website/checkout/storeSlug/CheckoutDemoNotice";
import CheckoutEmptyBag from "@/app/components/website/checkout/storeSlug/CheckoutEmptyBag";
import CheckoutHeader from "@/app/components/website/checkout/storeSlug/CheckoutHeader";
import CheckoutLoading from "@/app/components/website/checkout/storeSlug/CheckoutLoading";
import CheckoutNextSteps from "@/app/components/website/checkout/storeSlug/CheckoutNextSteps";
import CheckoutOrderSummary from "@/app/components/website/checkout/storeSlug/CheckoutOrderSummary";
import CheckoutPaidBag from "@/app/components/website/checkout/storeSlug/CheckoutPaidBag";
import CheckoutPaymentAction from "@/app/components/website/checkout/storeSlug/CheckoutPaymentAction";
import CheckoutProblems from "@/app/components/website/checkout/storeSlug/CheckoutProblems";
import CheckoutSignIn from "@/app/components/website/checkout/storeSlug/CheckoutSignIn";
import CheckoutStateAlert from "@/app/components/website/checkout/storeSlug/CheckoutStateAlert";
import CheckoutTotals from "@/app/components/website/checkout/storeSlug/CheckoutTotals";
import CheckoutUnavailableState from "@/app/components/website/checkout/storeSlug/CheckoutUnavailableState";
import CartMergeNotice from "@/app/components/website/shared/CartMergeNotice";
import { richMessage } from "@/app/helpers/global/richMessage";
import { focusCheckoutHeading } from "@/app/helpers/website/cartFocus";
import { sampleMergeAdjustments } from "@/app/helpers/website/sampleBags";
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
  const cartTexts = useTranslation("cart");
  const page = useCheckoutPage(locale, store);
  const { checkout } = page;
  // Unique, because Next.js keeps the checkout of another store hidden in the document.
  const formId = useId();
  const formSlot = "order-2 lg:col-start-1 lg:row-start-1";

  return (
    <main id="main" className="flex-1">
      <CheckoutHeader storeName={store.name} backHref={page.backToCartHref} />

      <div className="site-wrap pt-12 pb-12">
        {page.scenario === "merged" && (
          <CheckoutCartCombinedNotice adjustments={sampleMergeAdjustments} className="mb-8 lg:mb-10" />
        )}
        {!page.isSample && <CartMergeNotice className="mb-8 lg:mb-10" />}
        <CheckoutStateAlert view={page.answeredView} storeName={store.name} />
        {page.view === "unavailable" ? (
          <CheckoutUnavailableState
            heading={(
              <h2 className="text-headline font-bold text-night-ink">
                {richMessage(t.unavailableTitle, { store: <bdi>{store.name}</bdi> })}
              </h2>
            )}
            backHref={page.backToCartHref}
          />
        ) : page.view === "loading" ? (
          <CheckoutLoading />
        ) : page.view === "failed" ? (
          <LoadError
            title={cartTexts.failed.title}
            body={cartTexts.failed.body}
            tryAgain={cartTexts.failed.tryAgain}
            busyLabel={cartTexts.failed.retrying}
            onRetry={() => {
              focusCheckoutHeading();
              page.reloadCart();
            }}
          />
        ) : page.view === "empty" ? (
          <CheckoutEmptyBag backHref={page.backToCartHref} />
        ) : page.view === "paid" ? (
          <CheckoutPaidBag orderHref={page.paidOrderHref} backHref={page.backToCartHref} />
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_480px] lg:grid-rows-[auto_auto_1fr]">
            {page.signInRequired ? (
              <CheckoutSignIn signInHref={page.signInHref} className={formSlot} />
            ) : (
              <CheckoutAddressForm
                formId={formId}
                defaults={page.addressDefaults}
                missingFields={page.missingFields}
                refusedFields={page.refusedFields}
                locked={page.locked}
                onPay={page.pay}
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
              updating={page.updating}
              editCartHref={page.editCartHref}
              className="lg:col-start-2 lg:row-start-1 lg:row-span-3"
            >
              {!page.signInRequired && (
                <CheckoutCouponField
                  coupon={page.coupon}
                  locked={page.locked}
                  storeName={store.name}
                  locale={locale}
                  className="order-4"
                />
              )}
              <CheckoutTotals
                subtotal={checkout.subtotal}
                totals={checkout.totals}
                updating={page.updating}
                className="order-5"
              />
              <CheckoutProblems
                problem={page.problem}
                editCartHref={page.editCartHref}
                paidOrderHref={page.paidOrderHref}
                retryTotal={page.retryTotal}
                retryBlocked={page.retryBlocked}
                className="order-6"
              />
              {!page.signInRequired && (
                <CheckoutPaymentAction
                  formId={formId}
                  canPay={page.canPay}
                  locked={page.locked}
                  isRetry={page.isRetry}
                  isPreview={page.isPreview}
                  total={checkout.totals?.total ?? null}
                  updating={page.updating}
                  className="order-7"
                />
              )}
            </CheckoutOrderSummary>
            <CheckoutDemoNotice
              demoStore={page.isDemoStore}
              className="order-8 lg:col-start-1 lg:row-start-3"
            />
          </div>
        )}
      </div>
    </main>
  );
}
