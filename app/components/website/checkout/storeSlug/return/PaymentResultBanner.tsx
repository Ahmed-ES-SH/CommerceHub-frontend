"use client";

import type { RefObject } from "react";
import { Check } from "lucide-react";
import CartBag from "@/app/components/website/shared/CartBag";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  paymentResult: PaymentResult;
  locale: Locale;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export default function PaymentResultBanner({ paymentResult, locale, headingRef }: Props) {
  const t = useTranslation("paymentResult");
  const store = paymentResult.order.store;

  return (
    <header className="awning focus-on-dark py-10">
      <div className="site-wrap flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-[46ch] flex-col gap-4">
          <span
            aria-hidden="true"
            className="grid size-16 place-items-center rounded-full bg-marigold text-night-ink"
          >
            <Check className="size-9" strokeWidth={3} />
          </span>
          <h1 ref={headingRef} tabIndex={-1} className="text-display text-canvas-white">
            {t.states.confirmed.title}
          </h1>
          <p className="text-lg text-canvas-white">
            {richMessage(t.states.confirmed.text, { store: <bdi>{store.name}</bdi> })}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center">
          <CartBag
            store={store}
            countLabel={formatPlural(t.items, paymentResult.itemCount, locale)}
            peek={paymentResult.items.map((line) => line.icon)}
          />
          <div aria-hidden="true" className="kerb mt-2 w-[200px]" />
        </div>
      </div>
    </header>
  );
}
