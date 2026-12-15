"use client";

import type { FieldErrors } from "react-hook-form";
import {
  basicFieldIds,
  kindFieldId,
  optionsTitleId,
  photoFieldId,
  versionFieldId,
  type VersionField,
} from "@/app/helpers/dashboard/productFormFieldIds";
import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import type {
  ProductFormPhoto,
  ProductFormValues,
  ProductFormVersionValues,
  ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";

/*
  The messages under the product form's fields, the summary above it after a
  failed save, and where the focus goes first (build notes 6). Every version
  and every kind of option has its own.
*/

export type ProductFormBasicField = keyof typeof basicFieldIds;
export type ProductFormVersionErrors = Partial<Record<VersionField, string>>;
export type ProductFormKindErrors = { name?: string; values?: string };

const BASIC_FIELDS: ProductFormBasicField[] = ["name", "slug", "description", "category"];
const VERSION_FIELDS: VersionField[] = ["option", "sku", "price", "compareAt", "stock"];

type Errors = FieldErrors<ProductFormValues>;

function basicMessages(errors: Errors): Partial<Record<ProductFormBasicField, string>> {
  return {
    name: errors.name?.message,
    slug: errors.slug?.message,
    description: errors.description?.message,
    category: errors.categoryId?.message,
  };
}

function kindMessages(errors: Errors, index: number): ProductFormKindErrors {
  const kind = errors.optionKinds?.[index];
  return { name: kind?.name?.message, values: kind?.values?.message };
}

function versionMessages(errors: Errors, index: number): ProductFormVersionErrors {
  const version = errors.versions?.[index];
  return {
    option: version?.attributes?.message,
    sku: version?.sku?.message,
    price: version?.priceCents?.message,
    compareAt: version?.compareAtPriceCents?.message,
    stock: version?.onHand?.message,
  };
}

const hasMessage = (messages: object) => Object.values(messages).some(Boolean);

/** The ids of the fields with a message, in page order, and the rows they are in. */
function errorTargets(
  errors: Errors,
  failedPhotos: ProductFormPhoto[],
  kinds: ProductOptionKind[],
  versions: ProductFormVersionValues[],
) {
  const basics = basicMessages(errors);
  const ids = BASIC_FIELDS.filter((field) => basics[field]).map(
    (field): string => basicFieldIds[field],
  );
  ids.push(...failedPhotos.map(({ key }) => photoFieldId(key, "retry")));
  kinds.forEach(({ key }, index) => {
    const messages = kindMessages(errors, index);
    if (messages.name) ids.push(kindFieldId.name(key));
    if (messages.values) ids.push(kindFieldId.add(key));
  });
  if (errors.versions?.message) ids.push(optionsTitleId);
  const rowKeys: string[] = [];
  versions.forEach(({ key }, index) => {
    const messages = versionMessages(errors, index);
    if (hasMessage(messages)) rowKeys.push(key);
    for (const field of VERSION_FIELDS) {
      if (messages[field]) ids.push(versionFieldId(key, field));
    }
  });
  return { ids, rowKeys };
}

export default function useProductFormErrors(productForm: ProductFormState) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const locale = useLocale();
  const { form, options, photos, rows } = productForm;
  const { kinds, versions } = options;
  const current = form.formState.errors;

  function labelsById(): Map<string, string> {
    const labels = new Map<string, string>([
      [basicFieldIds.name, t.fields.name],
      [basicFieldIds.slug, t.fields.address],
      [basicFieldIds.description, t.fields.description],
      [basicFieldIds.category, t.fields.category],
      [optionsTitleId, t.panels.options],
    ]);
    for (const { key, fileName } of photos.failed) {
      labels.set(
        photoFieldId(key, "retry"),
        formatMessage(t.photos.failed, { file: isolate(fileName) }),
      );
    }
    kinds.forEach(({ key, name }, index) => {
      const number = index + 1;
      const kind = name.trim() ? isolate(name.trim()) : formatMessage(t.options.kind, { number });
      labels.set(
        kindFieldId.name(key),
        kinds.length === 1 ? t.options.name : formatMessage(t.options.nameNumbered, { number }),
      );
      labels.set(
        kindFieldId.add(key),
        formatMessage(t.options.fieldOf, { field: t.options.values, option: kind }),
      );
    });
    const fields: Record<VersionField, string> = {
      option: t.options.option,
      sku: t.fields.sku,
      price: t.fields.price,
      compareAt: t.fields.oldPrice,
      stock: t.fields.inStock,
    };
    for (const { key, attributes } of versions) {
      for (const field of VERSION_FIELDS) {
        const label =
          options.mode === "one"
            ? fields[field]
            : formatMessage(t.options.fieldOf, {
                field: fields[field],
                option: optionLabel(attributes, t, joiner),
              });
        labels.set(versionFieldId(key, field), label);
      }
    }
    return labels;
  }

  const { ids } = errorTargets(current, photos.failed, kinds, versions);
  const labels = ids.length > 0 ? labelsById() : null;
  const summary = ids.map((id) => ({ id, label: labels?.get(id) ?? "" }));

  function focusFirstError(invalid: Errors) {
    const targets = errorTargets(
      invalid,
      photos.failed,
      form.getValues("optionKinds"),
      form.getValues("versions"),
    );
    rows.open(targets.rowKeys);
    rows.focus(targets.ids.slice(0, 1));
  }

  function focusVersion(key: string, field: VersionField) {
    rows.open([key]);
    rows.focus([versionFieldId(key, field)]);
  }

  return {
    errors: basicMessages(current),
    /** Every option is archived, so nothing is left to sell. */
    versionsMessage: current.versions?.message,
    kind: (index: number) => kindMessages(current, index),
    version: (index: number) => versionMessages(current, index),
    hasVersionError: (index: number) => hasMessage(versionMessages(current, index)),
    summary,
    summaryTitle: formatPlural(t.summary, summary.length, locale),
    focusField: (field: ProductFormBasicField) => rows.focus([basicFieldIds[field]]),
    focusVersion,
    focusFirstError,
  };
}

export type ProductFormErrors = ReturnType<typeof useProductFormErrors>;
