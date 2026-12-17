"use client";

import { ChevronDown } from "lucide-react";
import VendorCouponPreviewBody from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponPreviewBody";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponPreview } from "@/app/lib/dashboard/couponTypes";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "What shoppers see at checkout" (build notes 20): the last order with a
  coupon, or an example cart before the first one, in the store's own colors.
  Every amount comes from the server. On phones it folds into details.
*/
export default function VendorCouponCheckoutPreview({
  locale,
  store,
  preview,
}: {
  locale: Locale;
  store: StoreRef;
  preview: CouponPreview;
}) {
  const t = useTranslation("coupons.preview");

  return (
    <>
      <section
        aria-labelledby="coupon-preview"
        className="hidden min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 md:flex"
      >
        <h2 id="coupon-preview" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
          {t.title}
        </h2>
        <VendorCouponPreviewBody locale={locale} store={store} preview={preview} />
      </section>
      <details className="group min-w-0 rounded-2xl border border-kerb-line bg-canvas-white p-4 md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-heading text-[1.15rem] font-extrabold text-night-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt [&::-webkit-details-marker]:hidden">
          {t.title}
          <ChevronDown
            className="size-5 shrink-0 transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
            focusable="false"
          />
        </summary>
        <div className="mt-3 flex flex-col gap-4">
          <VendorCouponPreviewBody locale={locale} store={store} preview={preview} />
        </div>
      </details>
    </>
  );
}
