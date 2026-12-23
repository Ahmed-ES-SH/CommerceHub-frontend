"use client";

import { CircleAlert, Info, LoaderCircle } from "lucide-react";
import { useWatch } from "react-hook-form";
import PillButton from "@/app/components/global/PillButton";
import TextareaField from "@/app/components/global/form/TextareaField";
import VendorStockOptions from "@/app/components/vendorDashboard/shared/VendorStockOptions";
import VendorStockResult from "@/app/components/vendorDashboard/shared/VendorStockResult";
import VendorStockSingle from "@/app/components/vendorDashboard/shared/VendorStockSingle";
import type { useVendorStockAdjust } from "@/app/hooks/dashboard/useVendorStockAdjust";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { deltasOf } from "@/app/lib/dashboard/stockAdjustSchema";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Adjust = ReturnType<typeof useVendorStockAdjust>;

/** The longest note the API takes. */
const NOTE_MAX_LENGTH = 255;

/*
  The form inside the panel: the numbers, what changed, how many, a note
  only the seller reads, the result and the buttons. The body scrolls, the
  buttons stay in view. Every field locks while the save runs.
*/
export default function VendorStockForm({
  adjust,
  locale,
  options,
}: {
  adjust: Adjust;
  locale: Locale;
  options: VendorStockOption[];
}) {
  const t = useTranslation("stockAdjust");
  const { form, busy, problem, changed, rowErrors, nothingError, blocked, submit, requestClose } = adjust;
  const values = useWatch({ control: form.control });
  const amounts = options.map((_, index) => values.amounts?.[index] ?? 0);
  const deltas = deltasOf({ mode: values.mode ?? "add", amounts }, options.length);
  const notice = "flex items-start gap-2 text-[0.9rem] font-semibold";

  return (
    <form noValidate onSubmit={submit} aria-busy={busy || undefined} className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
        {changed && (
          <p role="status" className={cn(notice, "rounded-xl border-2 border-night-ink p-3 text-night-ink")}>
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
            <span>{t.changedNotice}</span>
          </p>
        )}
        {options.length === 1 ? (
          <VendorStockSingle
            locale={locale}
            option={options[0]}
            control={form.control}
            error={rowErrors[0] ?? nothingError}
            disabled={busy}
          />
        ) : (
          <>
            <VendorStockOptions
              locale={locale}
              options={options}
              amounts={amounts}
              control={form.control}
              rowErrors={rowErrors}
              disabled={busy}
            />
            {nothingError && (
              <p role="alert" className={cn(notice, "text-error-brick")}>
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
                <span>{nothingError}</span>
              </p>
            )}
          </>
        )}
        <TextareaField
          id="stock-note"
          label={
            <>
              {t.noteLabel} <span className="font-normal text-dusk-ink">{t.optional}</span>
            </>
          }
          hint={t.noteHint}
          rows={2}
          maxLength={NOTE_MAX_LENGTH}
          disabled={busy}
          placeholder={t.notePlaceholder}
          className="min-h-20"
          {...form.register("note")}
        />
        <VendorStockResult locale={locale} options={options} deltas={deltas} />
        <div role="alert" aria-live="assertive" className={problem ? undefined : "sr-only"}>
          {problem && (
            <p className={cn(notice, "text-error-brick")}>
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
              <span>{problem}</span>
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-3 border-t border-kerb-line bg-canvas-white p-6 sm:flex-row">
        <PillButton type="submit" variant="accent" disabled={busy || blocked} className="min-h-12 flex-1">
          <span className="inline-flex items-center gap-2">
            {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" focusable="false" />}
            {busy ? t.saving : t.save}
          </span>
        </PillButton>
        <PillButton type="button" variant="line" disabled={busy} onClick={requestClose} className="min-h-12 px-6">
          {t.cancel}
        </PillButton>
      </div>
    </form>
  );
}
