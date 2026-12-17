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

/* The body of the checkout preview, shared by the wide card and the phone's details. */
export default function VendorCouponPreviewBody({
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
      {preview.kind === "example" && <p className="text-[0.92rem] text-dusk-ink">{t.example}</p>}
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
    </>
  );
}
