"use client";

import type { Control } from "react-hook-form";
import VendorStockOptionRow from "@/app/components/vendorDashboard/vendor/products/VendorStockOptionRow";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StockAdjustValues } from "@/app/lib/dashboard/stockAdjustSchema";
import { OPTION_COLUMNS } from "@/app/lib/dashboard/stockPanelStyles";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const HEADS = ["option", "inStock", "reserved", "available", "change", "after"] as const;

/*
  A product with options (build notes 5): one row for each option with its
  units and its own change, in place of the single set of numbers. The
  column heads only show from 640px; each cell names itself for a screen
  reader, and on a phone the row is a card.
*/
export default function VendorStockOptions({
  locale,
  options,
  amounts,
  control,
  rowErrors,
  disabled,
}: {
  locale: Locale;
  options: VendorStockOption[];
  amounts: number[];
  control: Control<StockAdjustValues>;
  rowErrors: (string | undefined)[];
  disabled: boolean;
}) {
  const t = useTranslation("vendorProducts.adjust");

  return (
    <div className="flex flex-col gap-2">
      <div
        aria-hidden="true"
        className={cn(
          "hidden items-center gap-x-3 border-b border-kerb-line pb-2 text-[0.85rem] font-semibold text-dusk-ink sm:grid",
          OPTION_COLUMNS,
        )}
      >
        {HEADS.map((head) => (
          <span key={head}>{t.optionHeads[head]}</span>
        ))}
      </div>
      <ul aria-label={t.optionsLabel} className="divide-y divide-kerb-line">
        {options.map((option, index) => (
          <VendorStockOptionRow
            key={option.id}
            locale={locale}
            option={option}
            index={index}
            control={control}
            value={amounts[index] ?? 0}
            error={rowErrors[index]}
            disabled={disabled}
          />
        ))}
      </ul>
      <p className="text-[0.85rem] text-dusk-ink">{t.reservedNote}</p>
    </div>
  );
}
