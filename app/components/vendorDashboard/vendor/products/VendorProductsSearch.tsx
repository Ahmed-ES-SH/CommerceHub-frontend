"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The search field: a GET form to this page, so the word is part of the
  address, and a new search starts at page 1 because no page goes along.
  The filter and the development state switch ride along as hidden fields.
*/
export default function VendorProductsSearch({
  locale,
  status,
  q,
  scenario,
}: {
  locale: Locale;
  status: VendorProductStatus | null;
  q: string;
  scenario: string;
}) {
  const t = useTranslation("vendorProducts.search");

  return (
    <Form
      action={routes.vendor.products(locale)}
      scroll={false}
      role="search"
      autoComplete="off"
      className="relative w-full md:max-w-72"
    >
      {status && <input type="hidden" name="status" value={status} />}
      {scenario !== "normal" && <input type="hidden" name="mock" value={scenario} />}
      <Search
        className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-dusk-ink"
        aria-hidden="true"
        focusable="false"
      />
      <label htmlFor="vendor-products-q" className="sr-only">
        {t.label}
      </label>
      {/* The word is keyed, so Back and Forward show the search of the address. */}
      <input
        key={q}
        id="vendor-products-q"
        name="q"
        type="search"
        dir="auto"
        enterKeyHint="search"
        defaultValue={q}
        placeholder={t.placeholder}
        className="h-11 w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white ps-11 pe-4 text-[0.95rem] text-night-ink placeholder:text-dusk-ink"
      />
    </Form>
  );
}
