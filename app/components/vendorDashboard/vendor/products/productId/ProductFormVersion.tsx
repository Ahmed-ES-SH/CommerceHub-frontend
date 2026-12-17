"use client";

import MoneyField from "@/app/components/global/form/MoneyField";
import TextField from "@/app/components/global/form/TextField";
import ProductFormSavedStock from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormSavedStock";
import { versionFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import { PRODUCT_SKU_MAX } from "@/app/lib/dashboard/productFormSchema";

/*
  One version's four fields (build notes 6): SKU, price, old price and stock.
  A saved version's stock is a number, not a field: it only changes through
  Adjust stock. In a row of the options list every field's name includes the
  option, and from lg the column's title stands in for the labels.
*/
export default function ProductFormVersion({
  form,
  errors,
  index,
  inRow = false,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
  index: number;
  inRow?: boolean;
}) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const stock = useTranslation("stockAdjust");
  const version = form.options.versions[index];
  if (!version) return null;

  const messages = errors.version(index);
  const option = optionLabel(version.attributes, t, joiner);
  const nameOf = (field: string) =>
    inRow ? formatMessage(t.options.fieldOf, { field, option }) : undefined;
  const labelClassName = inRow ? "lg:sr-only" : undefined;
  const hint = inRow ? undefined : t.fields.exclTax;
  const moneyClassName = inRow ? "lg:ps-2.5 lg:pe-12" : undefined;

  return (
    <>
      <TextField
        id={versionFieldId(version.key, "sku")}
        label={t.fields.sku}
        labelClassName={labelClassName}
        aria-label={nameOf(t.fields.sku)}
        error={messages.sku}
        aria-required="true"
        dir="ltr"
        autoComplete="off"
        spellCheck={false}
        maxLength={PRODUCT_SKU_MAX}
        value={version.sku}
        readOnly={form.readOnly}
        onChange={(event) => form.setVersionSku(index, event.target.value)}
      />

      <MoneyField
        id={versionFieldId(version.key, "price")}
        label={t.fields.price}
        labelClassName={labelClassName}
        aria-label={nameOf(t.fields.price)}
        aria-required="true"
        error={messages.price}
        hint={hint}
        className={moneyClassName}
        value={version.priceCents}
        readOnly={form.readOnly}
        onValueChange={(cents) => form.setVersionPrice(index, cents)}
      />

      <MoneyField
        id={versionFieldId(version.key, "compareAt")}
        label={t.fields.oldPrice}
        labelClassName={labelClassName}
        aria-label={nameOf(t.fields.oldPrice)}
        error={messages.compareAt}
        hint={hint}
        className={moneyClassName}
        value={version.compareAtPriceCents}
        readOnly={form.readOnly}
        reportUnreadable
        onValueChange={(cents) => form.setVersionCompareAt(index, cents)}
      />

      {version.id ? (
        <ProductFormSavedStock
          units={form.stock.onHand(version)}
          inRow={inRow}
          // For one version the number stands alone, so the button needs no name.
          buttonLabel={
            inRow ? formatMessage(stock.buttonLabel, { name: option }) : undefined
          }
          onAdjust={form.readOnly ? undefined : () => form.stock.open(version)}
        />
      ) : (
        <TextField
          id={versionFieldId(version.key, "stock")}
          label={t.fields.inStock}
          labelClassName={labelClassName}
          aria-label={nameOf(t.fields.inStock)}
          aria-required="true"
          error={messages.stock}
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
    </>
  );
}
