"use client";

import MoneyField from "@/app/components/global/form/MoneyField";
import TextField from "@/app/components/global/form/TextField";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import { PRODUCT_SKU_MAX } from "@/app/lib/dashboard/productFormSchema";

/*
  One version's four fields (build notes 6): SKU, price, old price and stock.
  A saved option's stock is a number, not a field, until the Adjust stock
  panel lands in part 3.
*/
export default function ProductFormVersion({
  form,
  errors,
  index,
  saved,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
  index: number;
  saved: boolean;
}) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  const version = form.versions?.[index];
  if (!version) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <TextField
        id={`version-${index}-sku`}
        label={t.fields.sku}
        error={errors.errors.sku}
        dir="ltr"
        autoComplete="off"
        spellCheck={false}
        maxLength={PRODUCT_SKU_MAX}
        value={version.sku}
        readOnly={form.readOnly}
        onChange={(event) => form.setVersionSku(index, event.target.value)}
      />

      <MoneyField
        id={`version-${index}-price`}
        label={t.fields.price}
        error={errors.errors.price}
        hint={t.fields.exclTax}
        value={version.priceCents}
        readOnly={form.readOnly}
        onValueChange={(cents) => form.setVersionPrice(index, cents)}
      />

      <MoneyField
        id={`version-${index}-compare`}
        label={t.fields.oldPrice}
        error={errors.errors.compareAt}
        hint={t.fields.exclTax}
        value={version.compareAtPriceCents}
        readOnly={form.readOnly}
        reportUnreadable
        onValueChange={(cents) => form.setVersionCompareAt(index, cents)}
      />

      {saved ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
          <span className="min-h-6 text-[0.9rem] font-semibold">{t.fields.inStock}</span>
          <span dir="ltr" className="tnum text-base text-night-ink">
            {formatNumber(version.onHand, locale)}
          </span>
        </div>
      ) : (
        <TextField
          id={`version-${index}-stock`}
          label={t.fields.inStock}
          error={errors.errors.stock}
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          dir="ltr"
          value={Number.isNaN(version.onHand) ? "" : String(version.onHand)}
          readOnly={form.readOnly}
          onChange={(event) =>
            form.setVersionStock(
              index,
              event.target.value === "" ? Number.NaN : Number(event.target.value),
            )
          }
        />
      )}
    </div>
  );
}
