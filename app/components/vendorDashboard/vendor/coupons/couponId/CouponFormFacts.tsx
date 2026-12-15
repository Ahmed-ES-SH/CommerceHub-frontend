"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponCartExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

function differenceKey(cents: number): "less" | "more" | "same" {
  if (cents === 0) return "same";
  return cents < 0 ? "less" : "more";
}

/*
  The two results in large type, read out when they change. The customer can
  also pay more with a coupon, and then the page says so (build notes 20).
*/
export default function CouponFormFacts({
  locale,
  example,
}: {
  locale: Locale;
  example: CouponCartExample;
}) {
  const t = useTranslation("couponForm.example");
  const money = (cents: number) => <Money cents={cents} locale={locale} />;
  const fact = "tnum font-heading text-[1.45rem] leading-tight font-extrabold";

  return (
    <div role="status" className="mt-auto grid grid-cols-1 gap-4 sm:grid-cols-2">
      <p className={fact}>
        {richMessage(t[differenceKey(example.difference_cents)], {
          amount: money(Math.abs(example.difference_cents)),
        })}
      </p>
      <div className="flex flex-col gap-1">
        <p className={fact}>{richMessage(t.share, { amount: money(example.with.vendor_share_cents) })}</p>
        <p className="tnum text-[0.9rem] text-ink-mist">
          {richMessage(t.shareWithout, { amount: money(example.without.vendor_share_cents) })}
        </p>
      </div>
    </div>
  );
}
