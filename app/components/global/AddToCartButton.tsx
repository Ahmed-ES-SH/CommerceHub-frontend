"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { PillVariant } from "@/app/lib/global/pillButton";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type AddToCartButtonProps = {
  product: ProductCard;
  variant?: Extract<PillVariant, "line" | "lineSmall">;
  className?: string;
};

// "Add": puts the product's default variant in its store's bag. Its
// accessible name names the store ("Add Ramen bowl to your Copper Kettle bag").
// A product with several variants links to its page instead, so nobody gets a
// size or color they didn't choose.
export default function AddToCartButton({ product, variant = "line", className }: AddToCartButtonProps) {
  const locale = useLocale();
  const t = useTranslation("common.product");
  const { showToast } = useToast();
  const soldOut = !product.default_variant_id;
  const names = { product: isolate(product.name), store: isolate(product.store.name) };

  if (!soldOut && product.has_options) {
    return (
      <PillLink
        variant={variant}
        className={className}
        href={routes.product(locale, product.store.slug, product.slug)}
        aria-label={formatMessage(t.chooseOptionsLabel, names)}
      >
        {t.chooseOptions}
      </PillLink>
    );
  }

  return (
    <PillButton
      variant={variant}
      className={className}
      disabled={soldOut}
      aria-label={soldOut ? undefined : formatMessage(t.addLabel, names)}
      onClick={() => showToast(t.cartNotConnected, null)}
    >
      {soldOut ? t.soldOut : t.add}
    </PillButton>
  );
}
