"use client";

import VendorStockResultLine from "@/app/components/vendorDashboard/vendor/products/VendorStockResultLine";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { stockAfter } from "@/app/lib/dashboard/stockAdjustSchema";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/*
  Before and after of the change (build notes 5): what the shop holds, and
  what shoppers can buy. Both come from stockAfter(), the one function the
  form's rules use too. A product with options shows the sum of its options.
*/
export default function VendorStockResult({
  locale,
  options,
  deltas,
}: {
  locale: Locale;
  options: VendorStockOption[];
  deltas: number[];
}) {
  const t = useTranslation("vendorProducts.adjust");
  const afters = options.map((option, index) => stockAfter(option, deltas[index] ?? 0));

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-awning-mist p-4">
      <VendorStockResultLine
        label={t.after}
        before={sum(options.map((option) => option.on_hand))}
        after={sum(afters.map((after) => after.on_hand))}
        locale={locale}
      />
      <VendorStockResultLine
        label={t.afterAvailable}
        before={sum(options.map((option) => option.available))}
        after={sum(afters.map((after) => after.available))}
        locale={locale}
        divided
      />
    </div>
  );
}
