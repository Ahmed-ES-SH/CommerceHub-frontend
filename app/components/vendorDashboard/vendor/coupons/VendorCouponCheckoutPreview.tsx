"use client";

import Money from "@/app/components/global/Money";
import StoreName from "@/app/components/global/StoreName";
import VendorCouponReceipt from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponReceipt";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponPreview } from "@/app/lib/dashboard/couponTypes";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "What shoppers see at checkout" (build notes 20): the last order with a
  coupon, or an example cart before the first one, in the store's own colors.
  Every amount comes from the server. Phones leave it out.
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
    <section
      aria-labelledby="coupon-preview"
      className="hidden min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 md:flex"
    >
      <div className="flex flex-col gap-1">
        <h2 id="coupon-preview" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
          {t.title}
        </h2>
        {preview.kind === "example" && <p className="text-[0.92rem] text-dusk-ink">{t.example}</p>}
      </div>
      {preview.kind === "no_products" && <p className="text-[1rem] text-dusk-ink">{t.noProducts}</p>}
      {preview.kind === "below_minimum" && (
        <p className="text-[1rem] text-dusk-ink">
          {richMessage(t.belowMinimum, {
            amount: <Money cents={preview.min_subtotal_cents} locale={locale} />,
          })}
        </p>
      )}
      {(preview.kind === "order" || preview.kind === "example") && (
        <div
          style={storeThemeStyle(store.theme)}
          className="flex flex-1 flex-col overflow-hidden rounded-xl border border-kerb-line"
        >
          <div className="flex items-center justify-between gap-4 bg-store px-5 py-3 text-store-on">
            <StoreName store={store} role="phoneStrip" className="min-w-0 truncate" />
            <span className="text-[0.88rem]">{t.checkout}</span>
          </div>
          <div aria-hidden="true" className="h-3 bg-night-ink" />
          <div className="grid flex-1 place-items-center bg-store-tint p-5">
            <VendorCouponReceipt locale={locale} coupon={preview.coupon} totals={preview.totals} />
          </div>
        </div>
      )}
    </section>
  );
}
