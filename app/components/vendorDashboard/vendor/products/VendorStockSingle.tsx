"use client";

import { CircleAlert } from "lucide-react";
import { Controller, type Control } from "react-hook-form";
import VendorStockMode from "@/app/components/vendorDashboard/vendor/products/VendorStockMode";
import VendorStockNumbers from "@/app/components/vendorDashboard/vendor/products/VendorStockNumbers";
import VendorStockStepper from "@/app/components/vendorDashboard/vendor/products/VendorStockStepper";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StockAdjustValues } from "@/app/lib/dashboard/stockAdjustSchema";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

const AMOUNT_ID = "stock-amount";
const ERROR_ID = "stock-amount-error";

/*
  A product with one option (build notes 5): the three numbers, "Add stock"
  or "Remove stock", and how many. Taking away more than can go shows why
  under the field, in words and with an icon, and the form cannot be sent.
*/
export default function VendorStockSingle({
  locale,
  option,
  control,
  error,
  disabled,
}: {
  locale: Locale;
  option: VendorStockOption;
  control: Control<StockAdjustValues>;
  error: string | undefined;
  disabled: boolean;
}) {
  const t = useTranslation("vendorProducts.adjust");

  return (
    <>
      <VendorStockNumbers locale={locale} option={option} />
      <Controller
        control={control}
        name="mode"
        render={({ field }) => (
          <VendorStockMode value={field.value} onChange={field.onChange} disabled={disabled} />
        )}
      />
      <div className="flex flex-col gap-2">
        <label htmlFor={AMOUNT_ID} className="text-[0.95rem] font-bold text-night-ink">
          {t.amountLabel}
        </label>
        <Controller
          control={control}
          name="amounts.0"
          render={({ field }) => (
            <VendorStockStepper
              id={AMOUNT_ID}
              value={field.value ?? 0}
              onChange={field.onChange}
              signed={false}
              disabled={disabled}
              invalid={!!error}
              label={t.amountLabel}
              describedBy={error ? ERROR_ID : undefined}
            />
          )}
        />
        {error && (
          <p id={ERROR_ID} className="flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
            <span>{error}</span>
          </p>
        )}
      </div>
    </>
  );
}
