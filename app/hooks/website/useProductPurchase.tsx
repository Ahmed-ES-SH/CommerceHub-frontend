"use client";

import { useEffect, useState } from "react";
import { getProductStock, type ProductStockRow } from "@/app/helpers/website/getProductStock";
import type { ProductPage, ProductVariant } from "@/app/lib/global/catalogTypes";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";

type StockState = { rows: ProductStockRow[]; loading: boolean; failed: boolean };
export type ProductOptionChoice = { name: string; values: string[] };

function buildOptionChoices(variants: ProductVariant[]): ProductOptionChoice[] {
  const names = [...new Set(variants.flatMap((variant) => variant.attributes.map(({ name }) => name)))];
  return names.map((name) => ({
    name,
    values: [...new Set(variants.flatMap((variant) => variant.attributes
      .filter((attribute) => attribute.name === name)
      .map((attribute) => attribute.value)))],
  }));
}

function matchesSelection(variant: ProductVariant, selected: Record<string, string>) {
  return variant.attributes.every((attribute) => selected[attribute.name] === attribute.value);
}

function matchingVariant(variants: ProductVariant[], selected: Record<string, string>) {
  return variants.find((variant) => matchesSelection(variant, selected));
}

function selectedStock(rows: ProductStockRow[], variantId?: string) {
  return rows.find((row) => row.variant_id === variantId);
}

export function useProductPurchase(product: ProductPage, scenario: string) {
  const variants = product.variants;
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries((variants[0]?.attributes ?? []).map(({ name, value }) => [name, value])),
  );
  const [quantity, setQuantity] = useState(1);
  const [retryCount, setRetryCount] = useState(0);
  const [stock, setStock] = useState<StockState>({ rows: [], loading: true, failed: false });
  const variant = matchingVariant(variants, selected);
  const availability = selectedStock(stock.rows, variant?.id);
  const optionChoices = buildOptionChoices(variants);
  const everythingSoldOut = variants.length > 0
    && variants.every((item) => selectedStock(stock.rows, item.id)?.purchasable === false);
  const quantityLimit = availability?.purchasable
    ? Math.min(MAX_LINE_QUANTITY, availability.available)
    : 0;

  useEffect(() => {
    let isCurrent = true;
    getProductStock(variants.map(({ id }) => id), scenario, retryCount)
      .then((rows) => {
        if (!isCurrent) return;
        setStock({ rows, loading: false, failed: false });
      })
      .catch(() => {
        if (isCurrent) setStock({ rows: [], loading: false, failed: true });
      });
    return () => { isCurrent = false; };
  }, [retryCount, scenario, variants]);

  function chooseOption(name: string, value: string) {
    const nextSelection = { ...selected, [name]: value };
    const nextVariant = matchingVariant(variants, nextSelection);
    const nextStock = selectedStock(stock.rows, nextVariant?.id);
    const nextAvailability = nextStock?.purchasable ? nextStock.available : 0;
    setSelected(nextSelection);
    setQuantity((currentQuantity) => Math.min(currentQuantity, Math.max(1, Math.min(MAX_LINE_QUANTITY, nextAvailability))));
  }

  function changeQuantity(nextQuantity: number) {
    setQuantity(Math.max(1, Math.min(quantityLimit, nextQuantity)));
  }

  function retryStockCheck() {
    setStock((currentStock) => ({ ...currentStock, loading: true, failed: false }));
    setRetryCount((currentCount) => currentCount + 1);
  }

  return {
    availability,
    changeQuantity,
    chooseOption,
    everythingSoldOut,
    loading: stock.loading,
    failed: stock.failed,
    maxLineQty: MAX_LINE_QUANTITY,
    optionChoices,
    quantity,
    quantityLimit,
    retryStockCheck,
    selected,
    stockRows: stock.rows,
    variant,
  };
}
