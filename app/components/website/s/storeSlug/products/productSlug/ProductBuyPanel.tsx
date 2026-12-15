"use client";

import PillButton from "@/app/components/global/PillButton";
import ProductPrice from "@/app/components/global/ProductPrice";
import QuantityStepper from "@/app/components/website/shared/QuantityStepper";
import ProductOptionPicker from "@/app/components/website/s/storeSlug/products/productSlug/ProductOptionPicker";
import ProductStockLine, {
  type StockStatus,
} from "@/app/components/website/s/storeSlug/products/productSlug/ProductStockLine";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useProductPurchase } from "@/app/hooks/website/useProductPurchase";
import { useAddToCart } from "@/app/hooks/global/useAddToCart";
import type { ProductCard, ProductPage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { storeFaces } from "@/app/lib/global/storeFaces";

type Props = { product: ProductPage; locale: Locale };

function stockStatus(loading: boolean, failed: boolean, soldOut: boolean, available: number): StockStatus {
  if (loading) return "checking";
  if (failed) return "failed";
  if (soldOut) return "soldOut";
  return available <= LOW_STOCK_THRESHOLD ? "lowStock" : "inStock";
}

const LOW_STOCK_THRESHOLD = 4;

export default function ProductBuyPanel({ product, locale }: Props) {
  const t = useTranslation("product");
  const joiner = useTranslation("common.listJoiner");
  // The state switch in the address is read in the browser, so the panel
  // stays in the static HTML and is not rendered twice.
  const scenario = useMockScenario();
  const categories = useTranslation("storefront.categories");
  const addToCart = useAddToCart();
  const purchase = useProductPurchase(product, scenario);
  const storeFace = storeFaces[product.store.theme.face];
  const availability = purchase.availability?.available ?? 0;
  const selectedIsSoldOut = !purchase.loading && !purchase.failed && !purchase.availability?.purchasable;
  const status = stockStatus(
    purchase.loading,
    purchase.failed,
    purchase.everythingSoldOut || selectedIsSoldOut,
    availability,
  );
  const selectedValues = purchase.variant?.attributes.map(({ value }) => value)
    ?? Object.values(purchase.selected);
  const selectedOption = selectedValues.map(isolate).join(joiner);
  const stockMessage = selectedIsSoldOut && !purchase.everythingSoldOut && purchase.optionChoices.length > 0
    ? formatMessage(t.optionSoldOut, { option: selectedOption })
    : undefined;
  const cartProduct: ProductCard = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price_from_cents: purchase.variant?.price_cents ?? 0,
    compare_at_from_cents: purchase.variant?.compare_at_price_cents ?? null,
    image: product.images[0] ?? null,
    icon: product.icon,
    store: product.store,
    default_variant_id: purchase.variant?.id ?? null,
    has_options: product.variants.length > 1,
  };
  const canAdd = Boolean(purchase.variant) && purchase.availability?.purchasable
    && purchase.quantity <= availability && !purchase.loading && !purchase.failed;
  const limitReached = purchase.quantity === purchase.quantityLimit && purchase.quantityLimit === purchase.maxLineQty;

  return (
    <section className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-canvas-white p-5 sm:p-8">
      <div className="flex flex-col gap-4">
        {product.category && (
          <p className="text-sm text-dusk-ink">
            {categories[product.category.slug as keyof typeof categories]}
          </p>
        )}
        <h1
          className="text-headline font-bold text-store-tx"
          dir="auto"
          style={{ fontFamily: storeFace.family, fontWeight: storeFace.weight }}
        >
          <bdi>{product.name}</bdi>
        </h1>
        {purchase.variant && (
          <ProductPrice
            priceCents={purchase.variant.price_cents}
            compareAtCents={purchase.variant.compare_at_price_cents}
            locale={locale}
            size="tag"
          />
        )}
        {purchase.optionChoices.map((option) => (
          <ProductOptionPicker
            key={option.name}
            option={option}
            selected={purchase.selected}
            variants={product.variants}
            stockRows={purchase.stockRows}
            everythingSoldOut={purchase.everythingSoldOut}
            onChoose={purchase.chooseOption}
          />
        ))}
        <ProductStockLine
          status={status}
          count={availability}
          locale={locale}
          message={stockMessage}
          onRetry={purchase.retryStockCheck}
        />
        {purchase.everythingSoldOut ? (
          <PillButton variant="accent" disabled className="w-full">{t.soldOut}</PillButton>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <QuantityStepper
              value={purchase.quantity}
              limit={purchase.quantityLimit}
              locale={locale}
              decreaseLabel={t.decreaseQuantity}
              increaseLabel={t.increaseQuantity}
              onChange={purchase.changeQuantity}
            />
            <PillButton
              variant="accent"
              disabled={!canAdd}
              onClick={() => purchase.variant && addToCart(cartProduct, purchase.variant.id, purchase.quantity)}
              className="min-h-12 flex-1"
            >
              {t.addToBag}
            </PillButton>
          </div>
        )}
        {limitReached && <p className="text-sm text-dusk-ink">{t.quantityLimit}</p>}
      </div>
      <p className="rounded-xl bg-store-tint px-4 py-3 text-sm text-night-ink">
        {formatMessage(t.bagNote, { store: isolate(product.store.name) })}
      </p>
    </section>
  );
}
