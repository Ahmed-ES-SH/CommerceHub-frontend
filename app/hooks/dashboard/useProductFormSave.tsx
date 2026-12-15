"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  saveProduct,
  type SaveProductInput,
  type SaveProductResult,
} from "@/app/helpers/dashboard/saveProduct";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import { routes } from "@/app/lib/global/routes";

type SaveFailure = Extract<SaveProductResult, { ok: false }>;

/*
  The product form's save (build notes 6): the saving lock, the toast and the
  way back to Products, and the server's three answers. A failed answer never
  clears what the seller typed.
*/
export default function useProductFormSave({
  productForm,
  errors,
  scenario,
}: {
  productForm: ProductFormState;
  errors: ProductFormErrors;
  scenario: string;
}) {
  const router = useRouter();
  const locale = useLocale();
  const toast = useToast();
  const t = useTranslation("productForm");
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const { form, product, mode, readOnly, photos } = productForm;

  function inputFrom(values: ProductFormValues): SaveProductInput {
    return {
      mode,
      productId: product?.id,
      name: values.name,
      slug: values.slug,
      description: values.description,
      categoryId: values.categoryId,
      status: values.status,
      // The database keeps a description for each photo: the product's name (build notes 6).
      photos: values.photos.flatMap(({ id }, sortOrder) =>
        id ? [{ id, sortOrder, altText: values.name }] : [],
      ),
      versions: values.versions.map((version, position) => ({
        id: version.id,
        sku: version.sku,
        priceCents: version.priceCents,
        compareAtPriceCents: version.compareAtPriceCents,
        attributes: Object.fromEntries(version.attributes.map(({ name, value }) => [name, value])),
        status: version.status,
        position,
        ...(!version.id && { onHand: version.onHand }),
      })),
      scenario,
    };
  }

  function announceSaved(name: string) {
    toast.showToast(formatMessage(t.bar.savedToast, { name: isolate(name) }), null);
    router.push(routes.vendor.products(locale));
  }

  /*
    The focus waits for the next render, which also ends the saving lock: a
    locked field can't take it.
  */
  function showFieldConflict(result: SaveFailure): boolean {
    if (result.code === "ADDRESS_TAKEN") {
      form.setError("slug", {
        type: "server",
        message: formatMessage(t.fields.addressTaken, { suggestion: isolate(result.suggestion) }),
      });
      errors.focusField("slug");
      return true;
    }
    if (result.code === "SKU_TAKEN") {
      const message = formatMessage(t.fields.skuTaken, {
        product: isolate(result.productName),
      });
      const versions = form.getValues("versions");
      const index = versions.findIndex(
        (version) => version.status === "active" && version.sku.trim() === result.sku.trim(),
      );
      // An archived option has no SKU field to mark.
      if (index === -1) {
        setFailure(message);
        return true;
      }
      form.setError(`versions.${index}.sku`, { type: "server", message });
      errors.focusVersion(versions[index].key, "sku");
      return true;
    }
    return false;
  }

  /** New versions have an id now, so saving again updates them instead of adding them twice. */
  function withSavedIds(values: ProductFormValues, ids: string[]): ProductFormValues {
    return {
      ...values,
      versions: values.versions.map((version, index) => ({
        ...version,
        id: version.id ?? ids[index],
      })),
    };
  }

  async function send(values: ProductFormValues) {
    setFailure(null);
    setSaving(true);
    try {
      const result = await saveProduct(inputFrom(values));
      if (result.ok) {
        setShowSummary(false);
        productForm.startAgain(withSavedIds(values, result.data.versionIds));
        announceSaved(result.data.name);
        return;
      }
      if (!showFieldConflict(result)) setFailure(t.bar.failed);
    } catch {
      setFailure(t.bar.failed);
    } finally {
      setSaving(false);
    }
  }

  function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    // Enter in a field gets here too, and the photos have no id before they are uploaded.
    if (saving || readOnly || photos.uploadingCount > 0) return;
    setShowSummary(true);
    // Enter in a kind's name saves without leaving the field.
    productForm.options.settleNames();
    void form.handleSubmit(
      // A failed photo is no field the schema knows, but it stops the save like one.
      (values) => (photos.failed.length > 0 ? errors.focusFirstError({}) : send(values)),
      (invalid) => errors.focusFirstError(invalid),
    )();
  }

  return { saving, failure, showSummary, submit };
}
