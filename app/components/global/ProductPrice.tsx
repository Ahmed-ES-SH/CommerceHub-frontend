"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type ProductPriceProps = {
  priceCents: number;
  compareAtCents?: number | null;
  locale: Locale;
  /** "card": 1.12rem amount inline; "tag": 1rem amount above "excl. tax"; "page": 1.5rem amount inline. */
  size?: "card" | "tag" | "page";
  className?: string;
};

// A pre-checkout price: amount, struck compare-at, then "excl. tax" (DESIGN.md, Typography).
export default function ProductPrice({
  priceCents,
  compareAtCents,
  locale,
  size = "card",
  className,
}: ProductPriceProps) {
  const t = useTranslation("common.price");
  const was =
    compareAtCents && compareAtCents > priceCents ? <Money cents={compareAtCents} locale={locale} /> : null;

  if (size === "tag") {
    return (
      <span className={cn("tnum", className)}>
        <strong className="block text-base font-bold">
          <Money cents={priceCents} locale={locale} />
        </strong>
        {was && (
          <s className="text-[0.85rem] text-dusk-ink">
            <span className="sr-only">{richMessage(t.was, { amount: was })}</span>
            <span aria-hidden="true">{was}</span>
          </s>
        )}
        <small className="block text-[0.78rem] text-dusk-ink">{t.exclTax}</small>
      </span>
    );
  }
  return (
    <span className={cn("tnum flex min-w-0 flex-wrap items-baseline gap-x-[5px] *:whitespace-nowrap", className)}>
      <b className={cn("font-bold", size === "page" ? "text-2xl" : "text-[1.12rem]")}>
        <Money cents={priceCents} locale={locale} />
      </b>
      {was && (
        <s className="text-[0.85rem] text-dusk-ink">
          <span className="sr-only">{richMessage(t.was, { amount: was })}</span>
          <span aria-hidden="true">{was}</span>
        </s>
      )}
      <small className="text-[0.85rem] text-dusk-ink">{t.exclTax}</small>
    </span>
  );
}
