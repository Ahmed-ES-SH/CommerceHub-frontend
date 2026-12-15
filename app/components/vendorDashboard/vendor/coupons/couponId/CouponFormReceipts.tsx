"use client";

import VendorCouponTotals from "@/app/components/vendorDashboard/shared/VendorCouponTotals";
import CouponFormFacts from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormFacts";
import CouponFormReceiptsTable from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormReceiptsTable";
import CouponFormShipping from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormShipping";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponCartExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The same cart twice: two receipts side by side, or one table on a phone. */
export default function CouponFormReceipts({
  locale,
  code,
  example,
}: {
  locale: Locale;
  code: string;
  example: CouponCartExample;
}) {
  const t = useTranslation("couponForm.example");
  const receipt = "flex min-w-0 flex-col justify-between gap-4 rounded-xl bg-canvas-white p-5 text-night-ink";

  return (
    <>
      <div className="grid grid-cols-2 gap-4 max-sm:hidden">
        <div className={receipt}>
          <h3 className="text-[1rem] font-bold">{t.without}</h3>
          <VendorCouponTotals locale={locale} totals={example.without.totals} totalLabel={t.customerPays} />
        </div>
        <div className={receipt}>
          <h3 className="text-[1rem] font-bold break-words">
            {code ? richMessage(t.with, { code: <bdi dir="ltr">{code}</bdi> }) : t.withNoCode}
          </h3>
          <VendorCouponTotals locale={locale} totals={example.with.totals} totalLabel={t.customerPays} />
        </div>
      </div>
      <CouponFormReceiptsTable locale={locale} example={example} />
      <CouponFormShipping locale={locale} example={example} />
      <CouponFormFacts locale={locale} example={example} />
    </>
  );
}
