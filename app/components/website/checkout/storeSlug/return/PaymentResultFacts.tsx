"use client";

import LocalTime from "@/app/components/global/LocalTime";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = {
  locale: Locale;
  result: PaymentResult;
};

export default function PaymentResultFacts({ locale, result }: Props) {
  const t = useTranslation("paymentResult");
  const status = useTranslation("status");

  return (
    <div className="rounded-2xl bg-night-ink p-5 text-canvas-white print:bg-transparent print:text-night-ink">
      <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze print:text-dusk-ink">{t.orderNumber}</dt>
          <dd className="tnum font-heading text-xl leading-none font-extrabold sm:text-2xl">
            <bdi dir="ltr">{result.orderNumber}</bdi>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze print:text-dusk-ink">{t.date}</dt>
          <dd className="font-heading text-xl leading-none font-extrabold sm:text-2xl">
            <LocalTime iso={result.placedAt} locale={locale} kind="date" />
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-ink-haze print:text-dusk-ink">{status.paymentLabel}</dt>
          <dd>
            <StatusBadge kind="payment" status={result.paymentStatus} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
