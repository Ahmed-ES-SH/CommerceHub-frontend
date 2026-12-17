"use client";

import { Archive, ChevronDown, Trash2 } from "lucide-react";
import FieldError from "@/app/components/global/form/FieldError";
import Money from "@/app/components/global/Money";
import ProductFormOptionName from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptionName";
import ProductFormVersion from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormVersion";
import { versionFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import { optionRowColumns } from "@/app/lib/dashboard/productFormOptions";
import { cn } from "@/app/lib/global/utils";

/*
  One option on sale. From lg its fields stand in the list's columns. On a
  phone it is a closed row with its name, price and stock, and opens its
  fields. A row with an error stays open, so the summary's links can reach it.
*/
export default function ProductFormRow({
  form,
  errors,
  index,
  onRemove,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
  index: number;
  onRemove: () => void;
}) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const locale = useLocale();
  const version = form.options.versions[index];
  const { key, id, attributes, priceCents } = version;
  const onHand = form.stock.onHand(version);
  const hasError = errors.hasVersionError(index);
  const open = form.rows.isOpen(key) || hasError;
  const optionError = errors.version(index).option;
  const fieldsId = versionFieldId(key, "fields");
  const name = <ProductFormOptionName attributes={attributes} />;
  const RemoveIcon = id ? Archive : Trash2;

  return (
    <li
      className={cn(
        "items-start rounded-[10px] border border-kerb-line lg:rounded-none lg:border-0 lg:border-b lg:py-3",
        optionRowColumns,
      )}
    >
      <button
        type="button"
        id={versionFieldId(key, "toggle")}
        aria-expanded={open}
        aria-controls={fieldsId}
        onClick={() => {
          if (!hasError) form.rows.toggle(key);
        }}
        className="flex min-h-14 w-full cursor-pointer items-center gap-3 p-4 text-start lg:hidden"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-bold [overflow-wrap:anywhere]">{name}</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9rem] text-dusk-ink">
            {priceCents !== null && <Money cents={priceCents} locale={locale} className="tnum" />}
            <span>
              {t.fields.inStock}:{" "}
              <bdi dir="ltr" className="tnum">
                {Number.isNaN(onHand) ? t.totals.noPrice : formatNumber(onHand, locale)}
              </bdi>
            </span>
          </span>
        </span>
        <ChevronDown
          className={cn("size-5 shrink-0 transition-transform duration-150", open && "rotate-180")}
          aria-hidden="true"
          focusable="false"
        />
      </button>
      <span className="hidden min-h-12 content-center ps-3 font-bold [overflow-wrap:anywhere] lg:block">
        {name}
      </span>

      <div
        id={fieldsId}
        // Once its last error is fixed, the row in use must not close.
        onFocus={() => form.rows.open([key])}
        className={cn(
          open ? "grid items-start gap-4 px-4 pb-4 sm:grid-cols-2" : "hidden",
          "lg:contents",
        )}
      >
        <ProductFormVersion form={form} errors={errors} index={index} inRow />
        {!form.readOnly && (
          <button
            type="button"
            id={versionFieldId(key, "remove")}
            onClick={onRemove}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 justify-self-start rounded-full text-start text-[0.9rem] font-semibold text-dusk-ink transition-colors duration-150 hover:text-night-ink sm:col-span-full lg:col-span-1 lg:size-11 lg:justify-center lg:hover:bg-pavement"
          >
            <RemoveIcon className="size-5 shrink-0" aria-hidden="true" focusable="false" />
            <span className="lg:sr-only">
              {formatMessage(id ? t.options.archive : t.options.delete, {
                option: optionLabel(attributes, t, joiner),
              })}
            </span>
          </button>
        )}
      </div>
      {optionError && (
        <div
          id={versionFieldId(key, "option")}
          tabIndex={-1}
          className="px-4 pb-4 lg:col-span-full lg:px-3 lg:pt-2 lg:pb-0"
        >
          <FieldError>{optionError}</FieldError>
        </div>
      )}
    </li>
  );
}
