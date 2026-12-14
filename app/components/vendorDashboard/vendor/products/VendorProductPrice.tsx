"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/** One price, or "From $28.00 to $52.00" when the options cost different amounts. */
export default function VendorProductPrice({
  product,
  locale,
}: {
  product: Pick<VendorProductSummary, "price_from_cents" | "price_to_cents">;
  locale: Locale;
}) {
  const t = useTranslation("vendorProducts.price");
  const from = <Money cents={product.price_from_cents} locale={locale} />;

  if (product.price_from_cents === product.price_to_cents) return from;

  return (
    <>
      {richMessage(t.range, {
        from,
        to: <Money cents={product.price_to_cents} locale={locale} />,
      })}
    </>
  );
}
