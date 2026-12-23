"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  One price, or "From $28.00 to $52.00" when the options cost different
  amounts. A product with no option on sale has no price.
  The translated range holds non-breaking spaces, so a narrow column can
  only wrap it between its two amounts.
*/
export default function VendorProductPrice({
  product,
  locale,
}: {
  product: Pick<VendorProductSummary, "price_from_cents" | "price_to_cents">;
  locale: Locale;
}) {
  const t = useTranslation("vendorProducts.price");
  const { price_from_cents: lowest, price_to_cents: highest } = product;

  if (lowest === null || highest === null) {
    return (
      <>
        <span aria-hidden="true">—</span>
        <span className="sr-only">{t.none}</span>
      </>
    );
  }

  const from = <Money cents={lowest} locale={locale} />;
  if (lowest === highest) return from;

  return <>{richMessage(t.range, { from, to: <Money cents={highest} locale={locale} /> })}</>;
}
