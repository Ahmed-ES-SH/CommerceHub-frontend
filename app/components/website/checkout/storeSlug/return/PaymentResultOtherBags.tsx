"use client";

import Image from "next/image";
import StoreName from "@/app/components/global/StoreName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  bags: ResolvedCartStore[];
  locale: Locale;
};

/** The bags that are still to be paid for, one slim row for each store. */
export default function PaymentResultOtherBags({ bags, locale }: Props) {
  const t = useTranslation("paymentResult");

  return (
    <section aria-labelledby="payment-result-still-in-cart" className="flex min-w-0 flex-col gap-4">
      <h2 id="payment-result-still-in-cart" className="text-2xl font-bold text-night-ink">
        {t.stillInCart}
      </h2>
      <ul className="flex flex-col gap-4">
        {bags.map((bag) => {
          const photos = bag.lines.flatMap((line) => (line.image ? [line.image] : []));
          return (
            <li
              key={bag.storeSlug}
              className="overflow-hidden rounded-xl bg-canvas-white"
              style={storeThemeStyle(bag.store.theme)}
            >
              <div className="flex min-h-12 items-center justify-between gap-4 bg-store px-4 text-store-on">
                <StoreName store={bag.store} role="fascia" />
                <span className="shrink-0 text-sm">{formatPlural(t.items, bag.itemCount, locale)}</span>
              </div>
              <div className="flex items-center gap-3 p-3 sm:px-4">
                {photos.slice(0, 3).map((photo) => (
                  <Image
                    key={photo.id}
                    src={photo.url}
                    alt={photo.alt_text}
                    width={56}
                    height={56}
                    sizes="56px"
                    className="size-14 rounded-lg object-cover"
                  />
                ))}
                <p className="ms-auto text-end">
                  <bdi dir="ltr" className="tnum text-lg font-bold text-night-ink">
                    {bag.subtotal}
                  </bdi>{" "}
                  <span className="block text-xs text-dusk-ink">{t.exclTax}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
