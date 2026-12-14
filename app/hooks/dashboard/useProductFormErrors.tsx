"use client";

import type { FieldErrors, UseFormReturn } from "react-hook-form";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";

/*
  The messages under the product form's fields, the summary above it after a
  failed save, and where the focus goes first (build notes 6).
*/

export type ProductFormField =
  | "name"
  | "slug"
  | "description"
  | "category"
  | "sku"
  | "price"
  | "compareAt"
  | "stock";

export type ProductFormFieldErrors = Partial<Record<ProductFormField, string>>;

type VersionFieldErrors = {
  sku?: { message?: string };
  priceCents?: { message?: string };
  compareAtPriceCents?: { message?: string };
  onHand?: { message?: string };
};

const FIELD_ORDER: ProductFormField[] = [
  "name",
  "slug",
  "description",
  "category",
  "sku",
  "price",
  "compareAt",
  "stock",
];

const FIELD_IDS: Record<ProductFormField, string> = {
  name: "product-name",
  slug: "product-slug",
  description: "product-description",
  category: "product-category",
  sku: "version-0-sku",
  price: "version-0-price",
  compareAt: "version-0-compare",
  stock: "version-0-stock",
};

function firstVersion(errors: FieldErrors<ProductFormValues>): VersionFieldErrors | undefined {
  const versions = errors.versions as unknown as
    | Record<number, VersionFieldErrors>
    | undefined;
  return versions?.[0];
}

function fieldMessage(
  field: ProductFormField,
  errors: FieldErrors<ProductFormValues>,
): string | undefined {
  const version = firstVersion(errors);
  switch (field) {
    case "name":
      return errors.name?.message;
    case "slug":
      return errors.slug?.message;
    case "description":
      return errors.description?.message;
    case "category":
      return errors.categoryId?.message;
    case "sku":
      return version?.sku?.message;
    case "price":
      return version?.priceCents?.message;
    case "compareAt":
      return version?.compareAtPriceCents?.message;
    case "stock":
      return version?.onHand?.message;
  }
}

export default function useProductFormErrors(form: UseFormReturn<ProductFormValues>) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  const fieldErrors = form.formState.errors;
  const version = firstVersion(fieldErrors);

  const errors: ProductFormFieldErrors = {
    name: fieldErrors.name?.message,
    slug: fieldErrors.slug?.message,
    description: fieldErrors.description?.message,
    category: fieldErrors.categoryId?.message,
    sku: version?.sku?.message,
    price: version?.priceCents?.message,
    compareAt: version?.compareAtPriceCents?.message,
    stock: version?.onHand?.message,
  };

  const labels: Record<ProductFormField, string> = {
    name: t.fields.name,
    slug: t.fields.address,
    description: t.fields.description,
    category: t.fields.category,
    sku: t.fields.sku,
    price: t.fields.price,
    compareAt: t.fields.oldPrice,
    stock: t.fields.inStock,
  };

  const summary = FIELD_ORDER.filter((field) => errors[field]).map((field) => ({
    id: FIELD_IDS[field],
    label: labels[field],
  }));

  const focusField = (field: ProductFormField) => {
    document.getElementById(FIELD_IDS[field])?.focus();
  };

  const focusFirstError = (invalid?: FieldErrors<ProductFormValues>) => {
    const target = invalid ?? fieldErrors;
    const field = FIELD_ORDER.find((candidate) => fieldMessage(candidate, target));
    if (field) focusField(field);
  };

  return {
    errors,
    summary,
    summaryTitle: formatPlural(t.summary, summary.length, locale),
    focusField,
    focusFirstError,
  };
}

export type ProductFormErrors = ReturnType<typeof useProductFormErrors>;
