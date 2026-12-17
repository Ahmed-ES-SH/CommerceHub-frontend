"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

function keyFor(cents: number): "less" | "more" | "same" {
  if (cents === 0) return "same";
  return cents < 0 ? "less" : "more";
}

/* The one-line live summary above the fields on phones, linking to the example. */
export default function CouponFormPhoneSummary({
  locale,
  example,
}: {
  locale: Locale;
  example: CouponExample | null;
}) {
  const t = useTranslation("couponForm.example.phoneSummary");
  if (example?.kind !== "cart") return null;
  const total = <Money cents={example.with.totals.grand_total_cents} locale={locale} />;
  const amount = <Money cents={Math.abs(example.difference_cents)} locale={locale} />;

  return (
    <p className="m-0 text-[0.94rem] font-semibold text-night-ink xl:hidden">
      <a
        href="#coupon-example"
        className="inline-flex min-h-11 items-center rounded-sm text-start underline decoration-awning-cobalt decoration-2 underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt"
      >
        <span>{richMessage(t[keyFor(example.difference_cents)], { total, amount })}</span>
      </a>
    </p>
  );
}
