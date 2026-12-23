"use client";

import { Fragment } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import ProductIcon from "@/app/components/global/ProductIcon";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = {
  result: PaymentResult;
};

export default function PaymentResultItems({ result }: Props) {
  const t = useTranslation("paymentResult");

  return (
    <section className="flex flex-col" style={storeThemeStyle(result.store.theme)}>
      <div className="flex flex-col gap-5 rounded-t-2xl bg-canvas-white p-5 sm:p-6">
        <div>
          <h2 className="pb-4 text-xl font-semibold text-night-ink">
            {t.itemsHeading}
          </h2>
          <ul className="divide-y divide-kerb-line border-b border-kerb-line">
            {result.items.map((line) => (
              <li key={line.id} className="flex items-center gap-4 py-4 first:pt-0">
                {line.image ? (
                  <Image
                    src={line.image.url}
                    alt={line.image.alt_text}
                    width={80}
                    height={80}
                    sizes="80px"
                    className="size-16 shrink-0 rounded-lg object-cover sm:size-20"
                  />
                ) : (
                  <div className="grid size-16 shrink-0 place-items-center rounded-lg sm:size-20 bg-store-tint text-store-tx">
                    <ProductIcon name={line.icon} className="size-11" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-night-ink">
                    <bdi>{line.name}</bdi>
                  </h3>
                  {line.variantTitle && (
                    <p className="text-sm text-dusk-ink">
                      <bdi>{line.variantTitle}</bdi>
                    </p>
                  )}
                  <p className="text-dusk-ink">
                    <bdi dir="ltr">
                      {line.quantity} × {line.unitPrice}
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
            <address className="text-dusk-ink not-italic">
              {result.addressParts.map((part, index) => (
                <Fragment key={`${index}-${part}`}>
                  {index > 0 && " · "}
                  <bdi>{part}</bdi>
                </Fragment>
              ))}
            </address>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
