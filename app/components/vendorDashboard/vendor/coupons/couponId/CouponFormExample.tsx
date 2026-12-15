"use client";

import Money from "@/app/components/global/Money";
import CouponFormExampleItems from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormExampleItems";
import CouponFormReceipts from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormReceipts";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the coupon does to one cart (build notes 20). Every amount comes from
  the server, also while the seller types.
*/
export default function CouponFormExample({
  locale,
  code,
  example,
}: {
  locale: Locale;
  /** Empty until the seller typed one. */
  code: string;
  /** Null until a new coupon has a value. */
  example: CouponExample | null;
}) {
  const t = useTranslation("couponForm.example");
  const list = useTranslation("coupons.preview");
  const hasItems = example?.kind === "cart" || example?.kind === "order_below_minimum";
  const money = (cents: number) => <Money cents={cents} locale={locale} />;

  return (
    <section
      aria-labelledby="coupon-example"
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="coupon-example" className="font-heading text-[1.5rem] leading-tight font-extrabold break-words">
          {code ? richMessage(t.title, { code: <bdi dir="ltr">{code}</bdi> }) : t.titleNoCode}
        </h2>
        {hasItems && (
          <p className="text-[0.94rem] text-ink-mist">
            {example.order_number
              ? richMessage(t.fromOrder, { number: <bdi dir="ltr">{example.order_number}</bdi> })
              : list.example}
          </p>
        )}
      </div>
      {hasItems && <CouponFormExampleItems locale={locale} items={example.items} />}
      {example?.kind === "cart" && <CouponFormReceipts locale={locale} code={code} example={example} />}
      <div role="status" className="text-[1rem] text-ink-mist empty:hidden">
        {!example && t.prompt}
        {example?.kind === "no_products" && list.noProducts}
        {example?.kind === "below_minimum" &&
          richMessage(list.belowMinimum, { amount: money(example.min_subtotal_cents) })}
        {example?.kind === "order_below_minimum" &&
          richMessage(t.orderBelowMinimum, {
            subtotal: money(example.subtotal_cents),
            minimum: money(example.min_subtotal_cents),
          })}
      </div>
    </section>
  );
}
