"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { adjustVendorStock, type StockAdjustment } from "@/app/helpers/dashboard/adjustVendorStock";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  createStockAdjustSchema,
  deltasOf,
  removableUpTo,
  type StockAdjustValues,
} from "@/app/lib/dashboard/stockAdjustSchema";
import type { StockPanelProduct, VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/** `open` is apart from the rest, so the panel keeps its words while it closes. */
type PanelState = { product: StockPanelProduct; options: VendorStockOption[]; open: boolean };

/** The form as the API takes it: one signed change for each option, and the trimmed note. */
function adjustmentOf(options: VendorStockOption[], values: StockAdjustValues): StockAdjustment {
  const deltas = deltasOf(values, options.length);
  return {
    changes: options.map((option, index) => ({ variant_id: option.id, delta: deltas[index] })),
    note: values.note.trim(),
  };
}

const blankValues =(optionCount: number): StockAdjustValues => ({
  mode: "add",
  amounts: Array.from({ length: optionCount }, () => 0),
  note: "",
});

/*
  The Adjust stock panel of the products page and of the product form (build
  notes 5). The numbers of the rows change only after the helper answered. A
  failed answer keeps the panel open with what was typed; "the stock changed
  in the meantime" swaps in the new numbers, shows a notice and keeps what was
  typed too. Leaving with typed numbers asks first.
*/
export function useVendorStockAdjust({
  locale,
  scenario,
  onSaved,
}: {
  locale: Locale;
  scenario: string;
  onSaved: (productId: string, options: VendorStockOption[]) => void;
}) {
  const t = useTranslation("stockAdjust");
  const { showToast } = useToast();
  const [panel, setPanel] = useState<PanelState | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [changed, setChanged] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const options = panel?.options ?? [];

  const form = useForm<StockAdjustValues>({
    resolver: zodResolver(
      createStockAdjustSchema(options, {
        nothing: options.length > 1 ? t.errors.nothingMany : t.errors.nothingOne,
        notWhole: t.errors.notWhole,
        tooMany: (option) => {
          const max = formatNumber(removableUpTo(option), locale);
          if (option.reserved === 0) return formatMessage(t.errors.tooManyFree, { max });
          return formatPlural(t.errors.tooMany, option.reserved, locale, { max });
        },
      }),
    ),
    defaultValues: blankValues(1),
    mode: "onChange",
  });

  const values = useWatch({ control: form.control });
  const nothingTyped = (values.amounts ?? []).every((amount) => !amount);
  const typed = !nothingTyped || !!values.note?.trim();
  const rowErrors = options.map((_, index) => form.formState.errors.amounts?.[index]?.message);

  // New numbers can turn a typed amount into one that is too much: check again.
  const optionCount = options.length;
  const optionsKey = options.map((option) => `${option.id}:${option.reserved}`).join("|");
  useEffect(() => {
    if (!changed || !optionsKey) return;
    void form.trigger(
      Array.from({ length: optionCount }, (_, index) => `amounts.${index}` as const),
    );
  }, [changed, optionsKey, optionCount, form]);

  // The mode flips the sign of the one amount, so its check runs again.
  const mode = values.mode;
  useEffect(() => {
    if (optionCount === 1) void form.trigger("amounts.0");
  }, [mode, optionCount, form]);

  function openPanel(product: StockPanelProduct) {
    form.reset(blankValues(product.options.length));
    setFailed(false);
    setChanged(false);
    setPanel({ product, options: product.options, open: true });
  }

  function closePanel() {
    setPanel((current) => current && { ...current, open: false });
  }

  function requestClose() {
    if (busy) return;
    if (typed) setLeaveOpen(true);
    else closePanel();
  }

  function leave() {
    setLeaveOpen(false);
    closePanel();
  }

  function saved(product: StockPanelProduct, savedOptions: VendorStockOption[]) {
    onSaved(product.id, savedOptions);
    const inStock = savedOptions.reduce((sum, option) => sum + option.on_hand, 0);
    // The name may be in the other script; the isolate keeps the sentence's order.
    const name = isolate(product.saved_as ?? product.name);
    const message = { name, count: formatNumber(inStock, locale) };
    showToast(formatMessage(t.toast, message), null);
    closePanel();
  }

  const submit = form.handleSubmit(async (submitted) => {
    if (!panel) return;
    setBusy(true);
    setFailed(false);
    const result = await adjustVendorStock(adjustmentOf(panel.options, submitted), panel.options, scenario);
    setBusy(false);

    if (result.ok) {
      saved(panel.product, result.data.options);
    } else if (result.code === "STOCK_CHANGED") {
      setPanel({ ...panel, options: result.options });
      setChanged(true);
    } else {
      setFailed(true);
    }
  });

  return {
    panel,
    form,
    busy,
    failed,
    changed,
    typed,
    leaveOpen,
    setLeaveOpen,
    rowErrors,
    // "Enter how many": a message for the numbers as a whole, set by a send and gone once one is typed.
    nothingError: nothingTyped ? form.formState.errors.amounts?.message : undefined,
    // Nothing is sent while a row asks for more than can go.
    blocked: rowErrors.some(Boolean),
    openPanel,
    requestClose,
    leave,
    submit,
  };
}
