"use client";

import Money from "@/app/components/global/Money";
import CouponFormExampleItems from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormExampleItems";
import CouponFormFacts from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormFacts";
import CouponFormReceipts from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormReceipts";
import { NEW_COUPON_RULES } from "@/app/helpers/dashboard/couponFormValues";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the coupon does to one cart (build notes 20). Every amount comes from
  the server, also while the seller types. The answer comes first.
*/
export default function CouponFormExample({
  locale,
  code,
  example,
  failed,
  isDefaultExample,
}: {
  locale: Locale;
  /** Empty until the seller typed a valid code. */
  code: string;
  example: CouponExample | null;
  /** The example could not be loaded. */
  failed: boolean;
  /** The 10% example a new coupon shows before the seller types a value. */
  isDefaultExample: boolean;
}) {
  const t = useTranslation("couponForm.example");
  const list = useTranslation("coupons.preview");
  const hasItems = example?.kind === "cart" || example?.kind === "order_below_minimum";
  const money = (cents: number) => <Money cents={cents} locale={locale} />;

  function lineUnderTitle(current: CouponExample | null) {
    if (!current) return null;
    if (current.kind === "cart" || current.kind === "order_below_minimum") {
      if (current.order_number) {
        return richMessage(t.fromOrder, { number: <bdi dir="ltr">{current.order_number}</bdi> });
      }
      if (isDefaultExample) {
        return formatMessage(t.defaultExample, {
          percent: formatNumber(NEW_COUPON_RULES.percent_bps / 100, locale),
        });
      }
    }
    return list.example;
  }

  return (
    <section
      aria-labelledby="coupon-example"
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="coupon-example" className="font-heading text-[1.5rem] leading-tight font-extrabold break-words">
          {code ? richMessage(t.title, { code: <bdi dir="ltr">{code}</bdi> }) : t.titleNoCode}
        </h2>
        {hasItems && <p className="text-[0.94rem] text-ink-mist">{lineUnderTitle(example)}</p>}
      </div>
      {example?.kind === "cart" && <CouponFormFacts locale={locale} example={example} />}
      {example?.kind === "cart" && <CouponFormReceipts locale={locale} code={code} example={example} />}
      <div role="status" className="text-[1rem] text-ink-mist empty:hidden">
        {!example && (failed ? t.failed : t.prompt)}
        {example?.kind === "no_products" && list.noProducts}
        {example?.kind === "below_minimum" &&
          richMessage(list.belowMinimum, { amount: money(example.min_subtotal_cents) })}
        {example?.kind === "order_below_minimum" &&
          richMessage(t.orderBelowMinimum, {
            subtotal: money(example.subtotal_cents),
            minimum: money(example.min_subtotal_cents),
          })}
      </div>
      {hasItems && <CouponFormExampleItems locale={locale} items={example.items} />}
    </section>
  );
}
