"use client";

import { CircleAlert, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/** The row names this many nearly gone options; the rest are counted. */
const NAMED_OPTIONS = 2;

/*
  What can still be sold, and a badge when it is nearly gone or gone. Each
  badge has an icon and a word, so the warning does not rest on colour. A
  product with options names the ones that run out ("Rust: 2 left"), the
  way the design does, instead of saying "Low stock" for the whole product.
*/
export default function VendorProductStock({
  product,
  locale,
  display,
}: {
  product: Pick<
    VendorProductSummary,
    "id" | "available" | "low_stock" | "sold_out" | "low_options" | "options"
  >;
  locale: Locale;
  /** The phone list says "8 available"; the table's column head already does. */
  display: "count" | "labelled";
}) {
  const t = useTranslation("vendorProducts.stock");
  const count = formatNumber(product.available, locale);
  const badge = "inline-flex items-center gap-1 text-[0.85rem] font-semibold";
  const several = product.options.length > 1;
  const named = several ? product.low_options.slice(0, NAMED_OPTIONS) : [];
  const unnamed = several ? product.low_options.length - named.length : 0;

  return (
    <div
      className={cn(
        "flex gap-x-2.5 gap-y-1",
        // The table stacks the badges under the number so its columns fit.
        display === "labelled" ? "flex-wrap items-center" : "min-w-32 flex-col items-start",
      )}
    >
      <span className="tnum text-[0.95rem] font-bold text-night-ink">
        {display === "labelled" ? formatMessage(t.available, { count }) : count}
      </span>
      {product.sold_out && (
        <span className={cn(badge, "text-error-brick")}>
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
          {t.soldOut}
        </span>
      )}
      {product.low_stock && named.length === 0 && (
        <span className={cn(badge, "text-night-ink")}>
          <TriangleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
          {t.low}
        </span>
      )}
      {named.map((option) => (
        <span key={option.id} className={cn(badge, "text-night-ink")}>
          <TriangleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
          <span>
            {richMessage(t.optionLeft, {
              name: <bdi>{option.title}</bdi>,
              count: formatNumber(option.available, locale),
            })}
          </span>
        </span>
      ))}
      {unnamed > 0 && (
        <Link
          href={`${routes.vendor.product(locale, product.id)}#stock`}
          className="text-[0.85rem] font-semibold text-dusk-ink underline underline-offset-2 hover:text-night-ink"
        >
          {formatPlural(t.moreLow, unnamed, locale)}
        </Link>
      )}
    </div>
  );
}
