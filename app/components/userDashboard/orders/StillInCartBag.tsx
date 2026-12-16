"use client";

import Image from "next/image";
import PillLink from "@/app/components/global/PillLink";
import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { WaitingBag } from "@/app/hooks/dashboard/useStillInCartBags";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";
import Money from "@/app/components/global/Money";

type StillInCartBagProps = { bag: WaitingBag; locale: Locale };

/* One waiting bag as a compact row: store name, up to three photos, count, subtotal and checkout. */
export default function StillInCartBag({ bag, locale }: StillInCartBagProps) {
  const t = useTranslation("common.cart");
  const { store, photos, itemCount, subtotalCents } = bag;

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3" style={storeThemeStyle(store.theme)}>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex shrink-0 items-center gap-1.5">
          {photos.map((photo) => (
            <span
              key={photo.key}
              className="relative size-12 overflow-hidden rounded-lg bg-store-tint"
            >
              {photo.image ? (
                <Image
                  src={photo.image.url}
                  alt={photo.image.alt_text || photo.productName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              ) : (
                <span className="grid size-full place-items-center">
                  <ProductIcon name={photo.icon} className="size-7 text-store-tx" />
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <StoreName store={store} role="bag" className="block truncate text-canvas-white" />
          <p className="tnum text-[0.85rem] text-ink-haze">
            {formatPlural(t.items, itemCount, locale)}
            <span aria-hidden="true"> · </span>
            {richMessage(t.subtotal, {
              amount: (
                <Money cents={subtotalCents} locale={locale} className="font-semibold text-canvas-white" />
              ),
            })}
          </p>
        </div>
      </div>
      <PillLink
        href={routes.checkout(locale, store.slug)}
        variant="line"
        aria-label={formatMessage(t.checkoutLabel, { store: isolate(store.name) })}
        className={cn(accountPillOnNight, "min-h-11")}
      >
        {t.checkout}
      </PillLink>
    </li>
  );
}
