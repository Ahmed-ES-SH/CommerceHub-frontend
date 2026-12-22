"use client";

import { useRef } from "react";
import PillButton from "@/app/components/global/PillButton";
import QuantityStepper from "@/app/components/website/shared/QuantityStepper";
import ProductOptionPicker from "@/app/components/website/s/storeSlug/products/productSlug/ProductOptionPicker";
import ProductStockLine from "@/app/components/website/s/storeSlug/products/productSlug/ProductStockLine";
import ProductFacts from "@/app/components/website/s/storeSlug/products/productSlug/ProductFacts";
import ProductStickyBar from "@/app/components/website/s/storeSlug/products/productSlug/ProductStickyBar";
import { DESCRIPTION_INLINE_LIMIT } from "@/app/lib/website/descriptionLimit";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useIsBelowViewport } from "@/app/hooks/website/useIsBelowViewport";
import type { ProductBuyBox } from "@/app/hooks/website/useProductBuyBox";
import type { ProductPage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { product: ProductPage; locale: Locale; buyBox: ProductBuyBox };

export default function ProductBuyPanel({ product, locale, buyBox }: Props) {
  const t = useTranslation("product");
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const addButtonBelow = useIsBelowViewport(addButtonRef);
  const shortDescription =
    product.description.length > 0 && product.description.length <= DESCRIPTION_INLINE_LIMIT;

  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-canvas-white p-5 sm:p-6 lg:col-start-2 lg:row-start-2 lg:self-start lg:rounded-t-none lg:rounded-b-2xl">
      {shortDescription && (
        <p className="whitespace-pre-line"><bdi>{product.description}</bdi></p>
      )}
      {buyBox.optionChoices.map((option) => (
        <ProductOptionPicker
          key={option.name}
          option={option}
          selected={buyBox.selected}
          variants={product.variants}
          stockRows={buyBox.stockRows}
          everythingSoldOut={buyBox.everythingSoldOut}
          onChoose={buyBox.chooseOption}
        />
      ))}
      <ProductStockLine
        status={buyBox.status}
        count={buyBox.availability}
        locale={locale}
        message={buyBox.stockMessage}
        onRetry={buyBox.retryStockCheck}
      />
      {buyBox.everythingSoldOut ? (
        <PillButton variant="accent" disabled className="w-full">{t.soldOut}</PillButton>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={buyBox.quantity}
            limit={buyBox.quantityLimit}
            locale={locale}
            decreaseLabel={t.decreaseQuantity}
            increaseLabel={t.increaseQuantity}
            onChange={buyBox.changeQuantity}
          />
          <PillButton
            ref={addButtonRef}
            variant="accent"
            disabled={!buyBox.canAdd}
            aria-disabled={buyBox.adding}
            aria-busy={buyBox.adding}
            onClick={buyBox.addToBag}
            className="min-h-12 flex-1"
          >
            {t.addToBag}
          </PillButton>
        </div>
      )}
      {buyBox.limitReached && <p className="text-sm text-dusk-ink">{t.quantityLimit}</p>}
      <p className="rounded-xl bg-store-tint px-4 py-3 text-sm text-night-ink">
        {formatMessage(t.bagNote, { store: isolate(product.store.name) })}
      </p>
      <ProductFacts product={product} buyBox={buyBox} />
      <ProductStickyBar locale={locale} buyBox={buyBox} belowViewport={addButtonBelow} />
    </section>
  );
}
