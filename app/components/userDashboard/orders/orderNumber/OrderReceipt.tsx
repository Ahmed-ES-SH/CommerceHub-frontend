"use client";

import { Printer } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import BuyAgainButton from "@/app/components/userDashboard/shared/BuyAgainButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderReceipt({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");

  return (
    <section
      aria-labelledby="receipt-heading"
      className="flex flex-col rounded-2xl bg-canvas-white p-6 sm:p-8 print:rounded-none print:p-0"
    >
      <h3 id="receipt-heading" className="font-heading text-[1.5rem] leading-none font-extrabold text-night-ink">
        {t.receipt}
      </h3>

      <dl className="mt-6 flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-dusk-ink">{t.subtotal}</dt>
          <dd className="font-semibold text-night-ink">
            <Money cents={order.totals.subtotal_cents} locale={locale} />
          </dd>
        </div>
        {order.coupon_code && (
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-dusk-ink">
              {t.discount} (<bdi dir="ltr">{order.coupon_code}</bdi>)
            </dt>
            <dd className="font-semibold text-night-ink">
              <Money cents={-order.totals.discount_cents} locale={locale} />
            </dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-dusk-ink">{t.shipping}</dt>
          <dd className="font-semibold text-night-ink">
            {order.totals.shipping_cents === 0 ? (
              t.free
            ) : (
              <Money cents={order.totals.shipping_cents} locale={locale} />
            )}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-dusk-ink">{t.taxRate}</dt>
          <dd className="font-semibold text-night-ink">
            <Money cents={order.totals.tax_cents} locale={locale} />
          </dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-4">
          <dt className="text-lg font-bold text-night-ink">{t.total}</dt>
          <dd className="font-heading text-[2rem] leading-none font-extrabold text-night-ink">
            <Money cents={order.totals.grand_total_cents} locale={locale} />
          </dd>
        </div>
      </dl>

      {(order.status !== "pending_payment" || order.paid_at) && (
        <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
          {order.status !== "pending_payment" && (
            <BuyAgainButton order={order} className="min-h-11" />
          )}
          {order.paid_at && (
            <PillButton variant="line" className="min-h-11" onClick={() => window.print()}>
              <Printer aria-hidden="true" focusable="false" className="size-4" />
              {t.printReceipt}
            </PillButton>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-1 border-t border-kerb-line pt-4 text-dusk-ink">
        <p>
          {order.paid_at ? (
            richMessage(t.paidOn, { date: <LocalTime iso={order.paid_at} locale={locale} kind="date" /> })
          ) : (
            t.notPaid
          )}
        </p>
        {order.refunded_at && (
          <p>
            {richMessage(t.refunded, { date: <LocalTime iso={order.refunded_at} locale={locale} kind="date" /> })}
          </p>
        )}
      </div>
    </section>
  );
}
