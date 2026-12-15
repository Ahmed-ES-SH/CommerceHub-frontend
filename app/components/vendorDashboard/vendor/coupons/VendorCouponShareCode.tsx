"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import VendorCouponTicket from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponTicket";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Stands in for "Last used" until the first order with a coupon (build notes 20): the newest active code, ready to copy. */
export default function VendorCouponShareCode({ locale, coupon }: { locale: Locale; coupon: Coupon }) {
  const t = useTranslation("coupons.share");
  const { showToast } = useToast();

  async function copyCode() {
    const code = isolate(coupon.code);
    try {
      await navigator.clipboard.writeText(coupon.code);
      showToast(formatMessage(t.copied, { code }), null);
    } catch {
      showToast(formatMessage(t.copyFailed, { code }), null);
    }
  }

  return (
    <section
      aria-labelledby="coupon-share-code"
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-awning-mist p-6 max-sm:p-4 xl:col-span-3"
    >
      <h2 id="coupon-share-code" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <div className="grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-[220px_1fr]">
        <VendorCouponTicket locale={locale} coupon={coupon} />
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-[46ch] text-[1rem] text-night-ink">{t.text}</p>
          <PillButton variant="line" className="min-h-11" onClick={() => void copyCode()}>
            <span className="inline-flex items-center gap-2">
              <Copy className="size-4" aria-hidden="true" focusable="false" />
              {t.copy}
            </span>
          </PillButton>
        </div>
      </div>
    </section>
  );
}
