"use client";

import { X } from "lucide-react";
import FieldWrapper, {
  FIELD_CONTROL_CLASS,
} from "@/app/components/global/form/FieldWrapper";
import PillButton from "@/app/components/global/PillButton";
import ProductFormAddValue from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormAddValue";
import { addKindId, kindFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormKindErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import {
  PRODUCT_OPTION_TEXT_MAX,
  type ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";
import { cn } from "@/app/lib/global/utils";

/* One kind of option: its name, its values and "Add value" (build notes 6, Options). */
export default function ProductFormKind({
  form,
  kind,
  number,
  errors,
}: {
  form: ProductFormState;
  kind: ProductOptionKind;
  number: number;
  errors: ProductFormKindErrors;
}) {
  const t = useTranslation("productForm.options");
  const { options, rows, readOnly } = form;
  const label = kind.name.trim()
    ? isolate(kind.name.trim())
    : formatMessage(t.kind, { number });

  function removeValue(value: string, index: number) {
    if (!options.removeValue(kind.key, value)) return;
    // The next value takes the place of this one.
    rows.focus([
      kindFieldId.remove(kind.key, index),
      kindFieldId.remove(kind.key, index - 1),
      kindFieldId.add(kind.key),
    ]);
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="flex min-w-0 flex-col gap-3 rounded-xl bg-pavement p-4"
    >
      <FieldWrapper id={kindFieldId.name(kind.key)} label={t.name} error={errors.name}>
        {(controlProps) => (
          <input
            {...controlProps}
            type="text"
            dir="auto"
            autoComplete="off"
            maxLength={PRODUCT_OPTION_TEXT_MAX}
            value={kind.name}
            readOnly={readOnly}
            onChange={(event) => options.renameKind(kind.key, event.target.value)}
            onBlur={readOnly ? undefined : options.settleNames}
            className={cn(FIELD_CONTROL_CLASS, "col-span-2 h-12 font-semibold")}
          />
        )}
      </FieldWrapper>

      {kind.values.length > 0 && (
        <ul aria-label={t.values} className="m-0 flex list-none flex-wrap gap-2 p-0">
          {kind.values.map((value, index) => (
            <li
              key={value}
              className="inline-flex min-h-11 max-w-full items-center rounded-full border border-kerb-line bg-canvas-white ps-4 text-[0.95rem] font-semibold"
            >
              <bdi className={cn("min-w-0 py-1 [overflow-wrap:anywhere]", readOnly && "pe-4")}>
                {value}
              </bdi>
              {!readOnly && (
                <button
                  type="button"
                  id={kindFieldId.remove(kind.key, index)}
                  aria-label={formatMessage(t.removeValue, { value: isolate(value) })}
                  onClick={() => removeValue(value, index)}
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-dusk-ink transition-colors duration-150 hover:text-night-ink"
                >
                  <X className="size-4" aria-hidden="true" focusable="false" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {!readOnly && (
        <ProductFormAddValue
          id={kindFieldId.add(kind.key)}
          kindLabel={label}
          error={errors.values}
          onAdd={(value) => options.addValue(kind.key, value)}
          onFocusRequest={rows.focus}
        />
      )}

      {!readOnly && options.kinds.length > 1 && (
        <PillButton
          aria-label={formatMessage(t.fieldOf, { field: t.removeKind, option: label })}
          onClick={() => {
            if (options.removeKind(kind.key)) rows.focus([addKindId]);
          }}
          className="min-h-11 self-start"
        >
          {t.removeKind}
        </PillButton>
      )}
    </div>
  );
}
