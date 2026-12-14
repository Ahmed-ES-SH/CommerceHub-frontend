"use client";

import ProductFormArchivedRow from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormArchivedRow";
import ProductFormRow from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormRow";
import { optionsTitleId, versionFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import { optionRowColumns } from "@/app/lib/dashboard/productFormOptions";
import { cn } from "@/app/lib/global/utils";

/*
  Every option with its fields (build notes 6, Options and Mobile): a table's
  look from lg, rows that open on a phone, and the archived ones at the end.
*/
export default function ProductFormRows({
  form,
  errors,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm");
  const { options, rows } = form;

  function removeRow(key: string, index: number) {
    const neighbours = [options.active[index + 1], options.active[index - 1]];
    if (!options.removeRow(key)) return;
    // The delete button is hidden in a closed row, so the row's own button is next.
    rows.focus([
      ...neighbours.flatMap((row) =>
        row ? [versionFieldId(row.key, "remove"), versionFieldId(row.key, "toggle")] : [],
      ),
      optionsTitleId,
    ]);
  }

  function bringBack(key: string) {
    if (!options.bringBack(key)) return;
    rows.focus([versionFieldId(key, "remove"), versionFieldId(key, "toggle")]);
  }

  return (
    <div>
      <div
        aria-hidden="true"
        className={cn(
          "hidden items-center rounded-lg bg-pavement py-3 text-[0.88rem] font-semibold text-dusk-ink",
          optionRowColumns,
        )}
      >
        <span className="ps-3">{t.options.option}</span>
        <span>{t.fields.sku}</span>
        <span>{t.fields.price}</span>
        <span>{t.fields.oldPrice}</span>
        <span>{t.fields.inStock}</span>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 lg:gap-0">
        {options.versions.map((version, index) =>
          version.status === "active" ? (
            <ProductFormRow
              key={version.key}
              form={form}
              errors={errors}
              index={index}
              onRemove={() => removeRow(version.key, index)}
            />
          ) : (
            <ProductFormArchivedRow
              key={version.key}
              version={version}
              onHand={form.stock.onHand(version)}
              onBringBack={
                !form.readOnly && options.canBringBack(version)
                  ? () => bringBack(version.key)
                  : undefined
              }
            />
          ),
        )}
      </ul>
    </div>
  );
}
