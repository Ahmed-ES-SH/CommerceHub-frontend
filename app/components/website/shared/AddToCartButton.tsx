"use client";

import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useAddToCart } from "@/app/hooks/website/useAddToCart";
import type { PillVariant } from "@/app/lib/global/pillButton";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type AddToCartButtonProps = {
  product: ProductCard;
  variant?: Extract<PillVariant, "line" | "lineSmall">;
  className?: string;
};

// "Add": puts the product's default variant in its store's bag. Its
// accessible name names the store ("Add Ramen bowl to your Copper Kettle bag").
export default function AddToCartButton({ product, variant = "line", className }: AddToCartButtonProps) {
  const t = useTranslation("common.product");
  const addToCart = useAddToCart();
  const soldOut = !product.default_variant_id;

  return (
    <PillButton
      variant={variant}
      className={className}
      disabled={soldOut}
      aria-label={
        soldOut
          ? undefined
          : formatMessage(t.addLabel, { product: isolate(product.name), store: isolate(product.store.name) })
      }
      onClick={() => addToCart(product)}
    >
      {soldOut ? t.soldOut : t.add}
    </PillButton>
  );
}
