"use client";

import { Truck } from "lucide-react";
import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponCartExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";

/* Why the shipping changes, or why it doesn't: free shipping is checked after the discount. */
export default function CouponFormShipping({
  locale,
  example,
}: {
  locale: Locale;
  example: CouponCartExample;
}) {
  const t = useTranslation("couponForm.example.shipping");
  const money = (cents: number) => <Money cents={cents} locale={locale} />;

  return (
    <div className="flex items-center gap-3.5 rounded-xl bg-pavement-deep p-4 text-night-ink">
      <Truck className="size-6 shrink-0 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
      <p className="min-w-0 text-[0.94rem] leading-snug font-semibold">
        {richMessage(t[example.shipping], {
          before: money(example.without.items_after_discount_cents),
          after: money(example.with.items_after_discount_cents),
          limit: money(FREE_SHIPPING_MIN_CENTS),
          fee: money(example.with.totals.shipping_cents),
        })}
      </p>
    </div>
  );
}
