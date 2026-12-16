"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResultTotals } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  locale: Locale;
  orderNumber: string;
  totals: PaymentResultTotals;
};

export default function PaymentResultTotals({ locale, orderNumber, totals }: Props) {
  const t = useTranslation("paymentResult");

  return (
    <section className="flex flex-col lg:sticky lg:top-24">
      <div className="flex flex-col gap-4 rounded-t-2xl bg-canvas-white p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-night-ink">
          {t.receiptHeading}
        </h2>
        <dl className="flex flex-col gap-3">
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
          <div className="mt-1 flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-3">
            <dt className="text-lg font-bold text-night-ink">{t.total}</dt>
            <dd className="text-2xl font-bold leading-none text-night-ink">
              <bdi dir="ltr">{totals.total}</bdi>
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-3 print:hidden">
          <PillLink
            href={routes.myOrder(locale, orderNumber)}
            variant="lineSmall"
            className="pointer-coarse:min-h-11"
          >
            {t.viewOrder}
          </PillLink>
          <PillButton variant="lineSmall" onClick={() => window.print()} className="pointer-coarse:min-h-11">
            {t.printReceipt}
          </PillButton>
        </div>
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
