"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { UNKNOWN_AVAILABILITY } from "@/app/helpers/website/catalogMappers";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useProductPurchase } from "@/app/hooks/website/useProductPurchase";
import type { ProductPage } from "@/app/lib/global/catalogTypes";
import type { StockStatus } from "@/app/components/website/s/storeSlug/products/productSlug/ProductStockLine";

const LOW_STOCK_THRESHOLD = 4;

function stockStatus(loading: boolean, failed: boolean, soldOut: boolean, available: number): StockStatus {
  if (loading) return "checking";
  if (failed) return "failed";
  if (soldOut) return "soldOut";
  if (available < 0) return "failed";
  return available <= LOW_STOCK_THRESHOLD ? "lowStock" : "inStock";
}

export function useProductBuyBox(product: ProductPage) {
  const t = useTranslation("product");
  const joiner = useTranslation("common.listJoiner");
  const cartNotConnected = useTranslation("common.product.cartNotConnected");
  const { showToast } = useToast();
  // The state switch in the address is read in the browser, so the panel
  // stays in the static HTML and is not rendered twice.
  const scenario = useMockScenario();
  const purchase = useProductPurchase(product, scenario);
  const availability = purchase.availability?.available ?? UNKNOWN_AVAILABILITY;
  const selectedIsSoldOut = !purchase.loading && !purchase.failed
    && purchase.availability?.purchasable === false;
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
  const canAdd = Boolean(purchase.variant) && purchase.availability?.purchasable === true
    && purchase.quantity <= availability && !purchase.loading && !purchase.failed;
  const limitReached = purchase.quantity === purchase.quantityLimit && purchase.quantityLimit === purchase.maxLineQty;

  function add() {
    showToast(cartNotConnected, null);
  }

  return {
    availability,
    canAdd,
    changeQuantity: purchase.changeQuantity,
    chooseOption: purchase.chooseOption,
    everythingSoldOut: purchase.everythingSoldOut,
    limitReached,
    optionChoices: purchase.optionChoices,
    quantity: purchase.quantity,
    quantityLimit: purchase.quantityLimit,
    retryStockCheck: purchase.retryStockCheck,
    selected: purchase.selected,
    status,
    stockMessage,
    stockRows: purchase.stockRows,
    variant: purchase.variant,
    add,
  };
}

export type ProductBuyBox = ReturnType<typeof useProductBuyBox>;
