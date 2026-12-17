"use client";

import { useEffect } from "react";
import CouponFormBar from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormBar";
import CouponFormDiscount from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormDiscount";
import CouponFormExample from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormExample";
import CouponFormGoodToKnow from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormGoodToKnow";
import CouponFormHeading from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormHeading";
import CouponFormNotice from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormNotice";
import CouponFormPhoneSummary from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormPhoneSummary";
import CouponFormRules from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormRules";
import { couponFieldIds } from "@/app/helpers/dashboard/couponFormFocus";
import { useCouponForm } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponFormData } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  V14 Add or edit coupon (build notes 20): the discount and the rules beside
  the example cart. Phones read one column in the same order.
*/
export default function CouponForm({
  locale,
  data,
  scenario,
}: {
  locale: Locale;
  data: CouponFormData;
  scenario: string;
}) {
  const t = useTranslation("couponForm.deleted");
  const form = useCouponForm({ locale, data, scenario });

  // "Extend dates" and "Raise limit" arrive with a hash: put the focus on that field.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id !== couponFieldIds.endDay && id !== couponFieldIds.usageLimit) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  if (form.deleted) return <CouponFormNotice locale={locale} title={t.title} body={t.body} />;

  return (
    <>
      <form onSubmit={form.submit} noValidate className="flex flex-col gap-6">
        <CouponFormHeading data={data} form={form} />
        <CouponFormPhoneSummary locale={locale} example={form.hasValue ? form.example : null} />
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[460px_minmax(0,1fr)]">
          <fieldset disabled={form.saving} className="m-0 flex min-w-0 flex-col gap-6 border-0 p-0 [&_input]:scroll-mb-24">
            <CouponFormDiscount form={form} />
            <CouponFormRules form={form} />
          </fieldset>
          <div className="flex min-w-0 flex-col gap-6">
            <CouponFormExample
              locale={locale}
              code={form.previewCode}
              example={form.example}
              isDefaultExample={form.exampleIsDefault}
            />
            <CouponFormGoodToKnow />
          </div>
        </div>
        {!form.readOnly && <CouponFormBar form={form} />}
      </form>
      {form.unsavedDialog}
    </>
  );
}
