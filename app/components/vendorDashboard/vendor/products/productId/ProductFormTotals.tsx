"use client";

import Money from "@/app/components/global/Money";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";

/* The options on sale in numbers: how many, their stock and their prices. */
export default function ProductFormTotals({
  versions,
  onHandOf,
}: {
  versions: ProductFormVersionValues[];
  onHandOf: (version: ProductFormVersionValues) => number;
}) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  // A stock field can be empty or wrong while it is typed.
  const stock = versions
    .map(onHandOf)
    .reduce((total, units) => total + (Number.isSafeInteger(units) && units > 0 ? units : 0), 0);
  const prices = versions.flatMap(({ priceCents }) =>
    priceCents === null || Number.isNaN(priceCents) ? [] : [priceCents],
  );
  const from = Math.min(...prices);
  const to = Math.max(...prices);

  const totals = [
    { label: t.totals.options, value: formatNumber(versions.length, locale) },
    { label: t.fields.inStock, value: formatNumber(stock, locale) },
    {
      label: t.totals.priceRange,
      value:
        prices.length === 0
          ? t.totals.noPrice
          : from === to
            ? <Money cents={from} locale={locale} />
            : richMessage(t.totals.range, {
                from: <Money cents={from} locale={locale} />,
                to: <Money cents={to} locale={locale} />,
              }),
    },
  ];

  return (
    <dl className="m-0 grid gap-5 rounded-xl bg-awning-mist px-6 py-4 sm:grid-cols-3">
      {totals.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-[0.9rem] font-semibold text-dusk-ink">{label}</dt>
          <dd className="tnum m-0 font-heading text-[1.6rem] leading-tight font-extrabold [font-stretch:115%]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
