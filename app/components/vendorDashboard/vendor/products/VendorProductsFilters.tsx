"use client";

import Link from "next/link";
import type { VendorProductList } from "@/app/helpers/dashboard/getVendorProducts";
import { productFilters, productsHref } from "@/app/helpers/dashboard/vendorProductsView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  The filter pills, with how many products each holds. They are links, so a
  filter is an address that can be shared, and a new filter goes back to
  page 1. The row scrolls on its own on a phone; the page never does.
*/
export default function VendorProductsFilters({
  locale,
  status,
  q,
  counts,
  scenario,
}: {
  locale: Locale;
  status: VendorProductStatus | null;
  q: string;
  counts: VendorProductList["counts"];
  scenario: string;
}) {
  const t = useTranslation("vendorProducts.filters");

  return (
    <nav aria-label={t.label} className="-mx-1 min-w-0 overflow-x-auto px-1 py-1">
      <ul className="flex w-max gap-2.5">
        {productFilters.map((filter) => {
          const current = filter === status;
          return (
            <li key={filter ?? "all"}>
              <Link
                href={productsHref(locale, { status: filter, q }, scenario)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] px-4 text-[0.92rem] font-semibold whitespace-nowrap transition-colors duration-150",
                  current
                    ? "border-night-ink bg-night-ink text-canvas-white"
                    : "border-kerb-line text-night-ink hover:border-night-ink",
                )}
              >
                <span>{t[filter ?? "all"]}</span>
                <span className="tnum">{formatNumber(counts[filter ?? "all"], locale)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
