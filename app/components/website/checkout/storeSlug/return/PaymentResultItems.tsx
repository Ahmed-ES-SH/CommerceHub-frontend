"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import ProductIcon from "@/app/components/global/ProductIcon";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";

type Props = {
  paymentResult: PaymentResult;
};

export default function PaymentResultItems({ paymentResult }: Props) {
  const t = useTranslation("paymentResult");

  return (
    <section className="flex flex-col" style={storeThemeStyle(paymentResult.order.store.theme)}>
      <div className="flex flex-1 flex-col justify-between gap-6 rounded-t-2xl bg-canvas-white p-6 sm:p-8">
        <div>
          <h2 className="pb-6 font-heading text-[1.75rem] leading-none font-extrabold text-night-ink">
            {t.itemsHeading}
          </h2>
          <ul className="divide-y divide-kerb-line border-b border-kerb-line">
            {paymentResult.items.map((line) => (
              <li key={line.id} className="flex items-center gap-5 py-5 first:pt-0 last:pb-0">
                {line.image ? (
                  <div className="shrink-0 rounded-xl bg-store-tint p-2">
                    <Image
                      src={line.image.url}
                      alt={line.image.alt_text}
                      width={104}
                      height={104}
                      className="size-20 rounded-lg object-cover sm:size-[104px]"
                    />
                  </div>
                ) : (
                  <div className="grid size-24 shrink-0 place-items-center rounded-xl bg-store-tint text-store-tx">
                    <ProductIcon name={line.icon} className="size-14" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-night-ink" dir="auto">
                    {line.name}
                  </h3>
                  <p className="text-sm text-dusk-ink" dir="auto">
                    {line.variantTitle}
                  </p>
                  <p className="text-dusk-ink">
                    <bdi dir="ltr">
                      {line.qty} × {line.unitPrice}
                    </bdi>
                  </p>
                </div>
                <p className="shrink-0 font-bold text-night-ink">
                  <bdi dir="ltr">{line.lineTotal}</bdi>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-night-ink" />
          <div>
            <p className="font-bold text-night-ink">{t.shippingTo}</p>
            <p className="text-dusk-ink" dir="auto">
              {paymentResult.shippingAddress}
            </p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
