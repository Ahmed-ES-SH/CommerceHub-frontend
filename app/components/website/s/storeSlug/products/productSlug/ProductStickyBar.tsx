"use client";

import PillButton from "@/app/components/global/PillButton";
import ProductPrice from "@/app/components/global/ProductPrice";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductBuyBox } from "@/app/hooks/website/useProductBuyBox";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  buyBox: ProductBuyBox;
  belowViewport: boolean | null;
};

export default function ProductStickyBar({ locale, buyBox, belowViewport }: Props) {
  const t = useTranslation("product");
  if (buyBox.everythingSoldOut || belowViewport !== true) return null;
  const hasOptions = buyBox.optionChoices.length > 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-kerb-line bg-canvas-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex min-w-0 flex-1 flex-col">
        {buyBox.variant && (
          <ProductPrice
            priceCents={buyBox.variant.price_cents}
            compareAtCents={buyBox.variant.compare_at_price_cents}
            locale={locale}
            size="card"
          />
        )}
        {hasOptions && buyBox.variant && (
          <p className="truncate text-sm text-dusk-ink"><bdi>{buyBox.variant.title}</bdi></p>
        )}
      </div>
      <PillButton
        variant="accent"
        disabled={!buyBox.canAdd}
        aria-disabled={buyBox.adding}
        aria-busy={buyBox.adding}
        onClick={buyBox.addToBag}
        className="shrink-0"
      >
        {t.addToBag}
      </PillButton>
    </div>
  );
}
