"use client";

import { Plus } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import ProductFormKind from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormKind";
import { addKindId, kindFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import { PRODUCT_OPTION_KINDS_MAX } from "@/app/lib/dashboard/productFormSchema";

/* The kinds of options, such as Size and Glaze, side by side (build notes 6, Options). */
export default function ProductFormKinds({
  form,
  errors,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm.options");
  const { kinds, addKind } = form.options;

  function addAndFocus() {
    const key = addKind();
    if (key) form.rows.focus([kindFieldId.name(key)]);
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {kinds.map((kind, index) => (
          <ProductFormKind
            key={kind.key}
            form={form}
            kind={kind}
            number={index + 1}
            errors={errors.kind(index)}
          />
        ))}
      </div>
      {!form.readOnly &&
        (kinds.length < PRODUCT_OPTION_KINDS_MAX ? (
          <PillButton id={addKindId} onClick={addAndFocus} className="min-h-11 self-start">
            <span className="inline-flex items-center gap-1.5">
              <Plus className="size-4" aria-hidden="true" focusable="false" />
              {t.addKind}
            </span>
          </PillButton>
        ) : (
          <p className="m-0 text-[0.9rem] text-dusk-ink">{t.kindsFull}</p>
        ))}
    </>
  );
}
