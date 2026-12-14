"use client";

import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";

type Props = {
  paymentResult: PaymentResult;
};

export default function PaymentResultFacts({ paymentResult }: Props) {
  const t = useTranslation("paymentResult");
  const status = useTranslation("status");

  return (
    <div className="rounded-2xl bg-night-ink p-6 text-canvas-white sm:p-8">
      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze">{t.orderNumber}</dt>
          <dd dir="ltr" className="tnum font-heading text-[1.75rem] leading-none font-extrabold">
            {paymentResult.order.number}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze">{t.date}</dt>
          <dd className="font-heading text-[1.75rem] leading-none font-extrabold">{paymentResult.placedOn}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze">{status.paymentLabel}</dt>
          <dd>
            <StatusBadge kind="payment" status={paymentResult.order.payment_status} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
