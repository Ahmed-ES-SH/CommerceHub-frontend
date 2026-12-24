"use client";

import Image from "next/image";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";
import { cn } from "@/app/lib/global/utils";

type StillInCartBagProps = { bag: ShopperCartStore; locale: Locale };

/* One waiting bag as a compact row: store name, up to three photos, count, subtotal and checkout. */
export default function StillInCartBag({ bag, locale }: StillInCartBagProps) {
  const t = useTranslation("common.cart");
  const { store, canSell, items, subtotalCents, updating } = bag;
  const checkoutLabel = formatMessage(t.checkoutLabel, { store: isolate(store.name) });
  const pillClass = cn(accountPillOnNight, "min-h-11");

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3" style={storeThemeStyle(store.theme)}>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex shrink-0 items-center gap-1.5">
          {items.slice(0, 3).map((item) => (
            <span
              key={item.variantId}
              className="relative size-12 overflow-hidden rounded-lg bg-store-tint"
            >
              {item.image ? (
                <Image
                  src={item.image.url}
                  alt={item.image.alt_text || item.productName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              ) : (
                <span className="grid size-full place-items-center">
                  <ProductIcon name={item.icon} className="size-7 text-store-tx" />
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          {/* As wide as the name, so a Latin one stays at the start of an Arabic row. */}
          <StoreName store={store} role="bag" oneLine className="block max-w-full self-start text-canvas-white" />
          <p className="tnum text-[0.85rem] text-ink-haze">
            {formatPlural(t.items, unitsInBag(items), locale)}
            <span aria-hidden="true"> · </span>
            <span aria-busy={updating} className={cn(updating && "opacity-60")}>
              {richMessage(t.subtotal, {
                amount: (
                  <Money cents={subtotalCents} locale={locale} className="font-semibold text-canvas-white" />
                ),
              })}
            </span>
          </p>
          {!canSell && <p className="text-[0.85rem] text-canvas-white">{t.storeUnavailable}</p>}
        </div>
      </div>
      {canSell ? (
        <PillLink
          href={routes.checkout(locale, store.slug)}
          variant="line"
          aria-label={checkoutLabel}
          className={pillClass}
        >
          {t.checkout}
        </PillLink>
      ) : (
        <PillButton variant="line" disabled aria-label={checkoutLabel} className={pillClass}>
          {t.checkout}
        </PillButton>
      )}
    </li>
  );
}
