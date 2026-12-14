"use client";

import Image from "next/image";
import StoreName from "@/app/components/global/StoreName";
import CartBag from "@/app/components/website/shared/CartBag";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  bags: ResolvedCartStore[];
  locale: Locale;
};

export default function PaymentResultOtherBags({ bags, locale }: Props) {
  const t = useTranslation("paymentResult");
  if (bags.length === 0) return null;

  return (
    <section aria-labelledby="payment-result-still-in-cart" className="flex flex-col gap-6">
      <h2 id="payment-result-still-in-cart" className="text-headline text-night-ink">
        {t.stillInCart}
      </h2>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        {bags.map((bag) => {
          const count = formatPlural(t.items, bag.itemCount, locale);
          const photos = bag.lines.flatMap((line) => (line.image ? [line.image] : []));
          return (
            <article key={bag.storeSlug} className="flex flex-col" style={storeThemeStyle(bag.store.theme)}>
              <div className="flex min-h-14 items-center justify-between gap-4 rounded-t-2xl bg-store px-5">
                <StoreName store={bag.store} role="fascia" className="text-store-on" />
                <span className="shrink-0 text-sm text-store-on">{count}</span>
              </div>
              <div
                className={cn(
                  "flex flex-1 flex-col items-center gap-4 border-x-8 border-store bg-store-tint p-5",
                  "sm:flex-row sm:items-center",
                )}
              >
                <CartBag store={bag.store} countLabel={count} />
                <div className="flex items-center gap-3">
                  {photos.slice(0, 2).map((photo) => (
                    <Image
                      key={photo.id}
                      src={photo.url}
                      alt={photo.alt_text}
                      width={80}
                      height={80}
                      className="size-20 rounded-xl object-cover"
                    />
                  ))}
                </div>
                <div className="ms-auto text-end">
                  <p className="tnum font-heading text-[1.75rem] font-bold leading-none text-night-ink">
                    {bag.subtotal}
                  </p>
                  <p className="pt-1 text-xs text-dusk-ink">{t.exclTax}</p>
                </div>
              </div>
              <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
            </article>
          );
        })}
      </div>
    </section>
  );
}
