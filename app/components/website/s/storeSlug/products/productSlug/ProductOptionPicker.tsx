"use client";

import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductOptionChoice } from "@/app/hooks/website/useProductPurchase";
import type { ProductStockRow } from "@/app/helpers/website/getProductStock";
import type { ProductVariant } from "@/app/lib/global/catalogTypes";
import { cn } from "@/app/lib/global/utils";

type Props = {
  option: ProductOptionChoice;
  selected: Record<string, string>;
  variants: ProductVariant[];
  stockRows: ProductStockRow[];
  everythingSoldOut: boolean;
  onChoose: (name: string, value: string) => void;
};

function variantForChoice(
  optionName: string,
  optionValue: string,
  selected: Record<string, string>,
  variants: ProductVariant[],
) {
  return variants.find((variant) => variant.attributes.every((attribute) =>
    attribute.name === optionName
      ? attribute.value === optionValue
      : selected[attribute.name] === attribute.value,
  ));
}

export default function ProductOptionPicker({
  option,
  selected,
  variants,
  stockRows,
  everythingSoldOut,
  onChoose,
}: Props) {
  const t = useTranslation("product");
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-semibold"><bdi>{option.name}</bdi></legend>
      <div className="flex flex-wrap gap-2">
        {option.values.map((optionValue) => {
          const matchingVariant = variantForChoice(option.name, optionValue, selected, variants);
          const stock = stockRows.find((row) => row.variant_id === matchingVariant?.id);
          const soldOut = !matchingVariant || stock?.purchasable === false;
          const active = selected[option.name] === optionValue;
          return (
            <PillButton
              key={optionValue}
              variant="line"
              aria-pressed={active}
              disabled={everythingSoldOut}
              onClick={() => onChoose(option.name, optionValue)}
              className={cn("min-h-11", active && "bg-night-ink text-canvas-white", soldOut && "line-through")}
            >
              <bdi>{optionValue}</bdi>
              {soldOut && <span className="sr-only">{t.soldOut}</span>}
            </PillButton>
          );
        })}
      </div>
    </fieldset>
  );
}
