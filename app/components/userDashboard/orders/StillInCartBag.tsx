"use client";

import BagShape from "@/app/components/global/BagShape";
import Money from "@/app/components/global/Money";
import StoreName from "@/app/components/global/StoreName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CartBagSummary } from "@/app/hooks/global/useCartBags";
import type { Locale } from "@/app/lib/global/locales";

/** The bag is drawn at most this wide, so three fit the dark panel. */
const MAX_BAG_WIDTH = 130;

type StillInCartBagProps = { bag: CartBagSummary; locale: Locale };

/* One bag in "Still in your cart": the store's bag, item count and subtotal. */
export default function StillInCartBag({ bag, locale }: StillInCartBagProps) {
  const common = useTranslation("common.cart");
  const { store, itemCount, subtotalCents } = bag;
  const { width, height, handle } = store.theme.bag;
  const scale = Math.min(1, MAX_BAG_WIDTH / width);
  const bagWidth = Math.round(width * scale);
  const bagHeight = Math.round(height * scale);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative shrink-0"
        style={{ ...storeThemeStyle(store.theme), width: bagWidth, height: bagHeight }}
      >
        <BagShape handle={handle} width={bagWidth} height={bagHeight} />
        <div className="absolute start-2 end-2 top-[56%] text-center text-store-on">
          <StoreName store={store} role="productTag" className="block" />
        </div>
      </div>
      <p className="tnum text-center text-[0.9rem] text-ink-haze">
        {formatPlural(common.items, itemCount, locale)}
        <span aria-hidden="true"> · </span>
        {richMessage(common.subtotal, {
          amount: (
            <Money cents={subtotalCents} locale={locale} className="font-semibold text-canvas-white" />
          ),
        })}
      </p>
    </div>
  );
}
