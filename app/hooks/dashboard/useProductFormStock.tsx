"use client";

import { useState } from "react";
import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useVendorStockAdjust } from "@/app/hooks/dashboard/useVendorStockAdjust";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct, VendorStockOption } from "@/app/lib/dashboard/vendorTypes";

type Units = Pick<VendorStockOption, "on_hand" | "reserved" | "available">;

/*
  The units of the product form's options (build notes 6, Edit product). A
  saved option changes only through the Adjust stock panel, which saves at
  once. So what the panel answered is kept here by option id, apart from the
  form's values: it is no change to save, and nothing in the form undoes it.
  A product that was read again holds newer numbers, so these are dropped.
*/
export default function useProductFormStock({
  product,
  name,
  photoUrl,
  storeId,
  onStockChanged,
}: {
  product: VendorProduct | null;
  /** The name as typed. */
  name: string;
  photoUrl: string | undefined;
  /** The store the page shows. */
  storeId: number;
  /** The units on the server are not what the page showed. */
  onStockChanged: () => void;
}) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const locale = useLocale();
  const [adjusted, setAdjusted] = useState<{
    of: VendorProduct | null;
    units: ReadonlyMap<string, Units>;
  }>({ of: product, units: new Map() });

  function keepAnswered(_productId: string, options: VendorStockOption[]) {
    const answered = options.map((each) => [each.id, each] as const);
    setAdjusted((current) => {
      const before = current.of === product ? current.units : [];
      return { of: product, units: new Map([...before, ...answered]) };
    });
    onStockChanged();
  }

  const adjust = useVendorStockAdjust({
    locale,
    storeId,
    onSaved: keepAnswered,
    onNumbersChanged: keepAnswered,
  });

  const loadedVariant = (id: string) => product?.variants.find((variant) => variant.id === id);

  function unitsOf({ id, onHand }: ProductFormVersionValues): Units {
    const answered = id && adjusted.of === product ? adjusted.units.get(id) : undefined;
    const known = answered ?? (id ? loadedVariant(id) : undefined);
    // A new option, or one this form just saved with the typed number: no
    // order can hold any of it yet.
    return known ?? { on_hand: onHand, reserved: 0, available: onHand };
  }

  function open(version: ProductFormVersionValues) {
    if (!product || !version.id) return;
    const { on_hand, reserved, available } = unitsOf(version);
    const productName = name.trim() || product.name;
    const option = version.attributes.length > 0 ? optionLabel(version.attributes, t, joiner) : null;
    const title = option ?? loadedVariant(version.id)?.title ?? productName;
    adjust.openPanel({
      id: product.id,
      name: productName,
      icon: product.icon,
      image: photoUrl ? { url: photoUrl, alt_text: isolate(productName) } : null,
      // The product's name alone would read as the stock of all its options.
      saved_as: option
        ? formatMessage(t.options.fieldOf, { field: isolate(productName), option })
        : undefined,
      options: [{ id: version.id, title, sku: version.sku, on_hand, reserved, available }],
    });
  }

  return {
    /** The units in the shop, or what is typed for a new option (NaN while it can't be read). */
    onHand: (version: ProductFormVersionValues) => unitsOf(version).on_hand,
    open,
    adjust,
  };
}

export type ProductFormStockState = ReturnType<typeof useProductFormStock>;
