"use client";

import type { RefObject } from "react";
import { Check } from "lucide-react";
import CartBagMark from "@/app/components/website/shared/CartBagMark";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentOrderDetails } from "@/app/helpers/website/getPaymentResult";

type Props = {
  details: PaymentOrderDetails;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export default function PaymentResultBanner({ details, headingRef }: Props) {
  const t = useTranslation("paymentResult");
  const store = details.order.store;

  return (
    <header className="awning-compact focus-on-dark z-2 print:hidden">
      <div className="site-wrap flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-marigold text-night-ink"
          >
            <Check className="size-7" strokeWidth={3} />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 ref={headingRef} tabIndex={-1} className="text-tool-title">
              {t.states.confirmed.title}
            </h1>
            <p>{richMessage(t.states.confirmed.text, { store: <bdi>{store.name}</bdi> })}</p>
          </div>
        </div>
        <div aria-hidden="true" className="hidden shrink-0 md:block" style={storeThemeStyle(store.theme)}>
          <CartBagMark store={store} icons={details.items.map((line) => line.icon)} />
        </div>
      </div>
    </header>
  );
}
