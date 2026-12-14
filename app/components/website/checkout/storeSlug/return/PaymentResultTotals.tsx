"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResultTotals } from "@/app/helpers/website/getPaymentResult";

type Props = {
  totals: PaymentResultTotals;
};

export default function PaymentResultTotals({ totals }: Props) {
  const t = useTranslation("paymentResult");

  return (
    <section className="flex flex-col">
      <div className="flex flex-1 flex-col justify-between gap-6 rounded-t-2xl bg-canvas-white p-6 sm:p-8">
        <h2 className="font-heading text-[1.75rem] leading-none font-extrabold text-night-ink">
          {t.receiptHeading}
        </h2>
        <dl className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-dusk-ink">{t.subtotal}</dt>
            <dd className="font-semibold text-night-ink">
              <bdi dir="ltr">{totals.subtotal}</bdi>
            </dd>
          </div>
          {totals.discountCents > 0 && (
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-dusk-ink">{t.discount}</dt>
              <dd className="font-semibold text-night-ink">
                <bdi dir="ltr">−{totals.discount}</bdi>
              </dd>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-dusk-ink">{t.shipping}</dt>
            <dd className="font-semibold text-night-ink">
              {totals.shippingIsFree ? (
                t.free
              ) : (
                <bdi dir="ltr">{totals.shipping}</bdi>
              )}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-dusk-ink">{t.taxLabel}</dt>
            <dd className="font-semibold text-night-ink">
              <bdi dir="ltr">{totals.tax}</bdi>
            </dd>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-4">
            <dt className="text-lg font-bold text-night-ink">{t.total}</dt>
            <dd className="text-2xl font-bold leading-none text-night-ink">
              <bdi dir="ltr">{totals.total}</bdi>
            </dd>
          </div>
        </dl>
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
