"use client";

import Image from "next/image";
import { useId } from "react";
import Money from "@/app/components/global/Money";
import StoreName from "@/app/components/global/StoreName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CartStore } from "@/app/lib/global/cartTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  bags: CartStore[];
  locale: Locale;
};

/** The bags that are still to be paid for, one slim row for each store. */
export default function PaymentResultOtherBags({ bags, locale }: Props) {
  const t = useTranslation("paymentResult");
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-4">
      <h2 id={headingId} className="text-2xl font-bold text-night-ink">
        {t.stillInCart}
      </h2>
      <ul className="flex flex-col gap-4">
        {bags.map((bag) => {
          const photos = bag.items.flatMap(({ variantId, image }) => (image ? [{ variantId, image }] : []));
          return (
            <li
              key={bag.store.slug}
              className="overflow-hidden rounded-xl bg-canvas-white"
              style={storeThemeStyle(bag.store.theme)}
            >
              <div className="flex min-h-12 items-center justify-between gap-4 bg-store px-4 text-store-on">
                <StoreName store={bag.store} role="fascia" />
                <span className="shrink-0 text-sm">{formatPlural(t.items, unitsInBag(bag.items), locale)}</span>
              </div>
              <div className="flex items-center gap-3 p-3 sm:px-4">
                {photos.slice(0, 3).map(({ variantId, image }) => (
                  <Image
                    key={variantId}
                    src={image.url}
                    alt={image.alt_text}
                    width={56}
                    height={56}
                    sizes="56px"
                    className="size-14 rounded-lg object-cover"
                  />
                ))}
                <p className="ms-auto text-end">
                  <Money
                    cents={bag.subtotalCents}
                    locale={locale}
                    className="tnum text-lg font-bold text-night-ink"
                  />{" "}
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
