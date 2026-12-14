"use client";

import { CircleAlert } from "lucide-react";
import { Controller, type Control } from "react-hook-form";
import VendorStockStepper from "@/app/components/vendorDashboard/vendor/products/VendorStockStepper";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { stockAfter, type StockAdjustValues } from "@/app/lib/dashboard/stockAdjustSchema";
import { OPTION_COLUMNS } from "@/app/lib/dashboard/stockPanelStyles";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  One option of a product with options (build notes 5): its units, a signed
  change and what is left after it. On a phone the row is a small card, so
  nothing scrolls sideways; from 640px it lines up under the column heads.
*/
export default function VendorStockOptionRow({
  locale,
  option,
  index,
  control,
  value,
  error,
  disabled,
}: {
  locale: Locale;
  option: VendorStockOption;
  index: number;
  control: Control<StockAdjustValues>;
  value: number;
  error: string | undefined;
  disabled: boolean;
}) {
  const t = useTranslation("vendorProducts.adjust");
  const errorId = `stock-option-${option.id}-error`;
  const units = [
    { key: "inStock", value: option.on_hand },
    { key: "reserved", value: option.reserved },
    { key: "available", value: option.available },
  ] as const;

  return (
    <li className="flex flex-col gap-2 py-3">
      <div className={cn("grid grid-cols-3 items-center gap-x-3 gap-y-3", OPTION_COLUMNS)}>
        <p className="col-span-3 min-w-0 text-[0.98rem] font-bold text-night-ink sm:col-span-1">
          <bdi>{option.title}</bdi>
        </p>
        {units.map((unit) => (
          <p key={unit.key} className="flex flex-col text-[0.95rem] font-semibold text-night-ink">
            <span className="text-[0.8rem] font-normal text-dusk-ink sm:sr-only">{t[unit.key]}</span>
            <span className="tnum">{formatNumber(unit.value, locale)}</span>
          </p>
        ))}
        <div className="col-span-3 sm:col-span-1">
          <Controller
            control={control}
            name={`amounts.${index}`}
            render={({ field }) => (
              <VendorStockStepper
                id={`stock-option-${option.id}`}
                value={value}
                onChange={field.onChange}
                signed
                disabled={disabled}
                invalid={!!error}
                label={formatMessage(t.optionChange, { name: isolate(option.title) })}
                describedBy={error ? errorId : undefined}
              />
            )}
          />
        </div>
        <p className="col-span-3 flex items-baseline justify-between text-[0.95rem] font-bold text-night-ink sm:col-span-1 sm:block">
          <span className="text-[0.8rem] font-normal text-dusk-ink sm:sr-only">{t.optionAfter}</span>
          <span className="tnum">{formatNumber(stockAfter(option, value).on_hand, locale)}</span>
        </p>
      </div>
      {error && (
        <p id={errorId} className="flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
          <span>{error}</span>
        </p>
      )}
    </li>
  );
}
