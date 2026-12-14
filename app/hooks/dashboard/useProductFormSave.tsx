"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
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
import type {
  ProductFormErrors,
  ProductFormField,
} from "@/app/hooks/dashboard/useProductFormErrors";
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
  const { form, product, mode, readOnly } = productForm;
  const { focusField } = errors;
  const conflictField = useRef<ProductFormField | null>(null);

  // A locked field cannot take the focus, so it moves once the saving lock is off.
  useEffect(() => {
    if (saving || !conflictField.current) return;
    focusField(conflictField.current);
    conflictField.current = null;
  }, [saving, focusField]);

  function inputFrom(values: ProductFormValues): SaveProductInput {
    return {
      mode,
      productId: product?.id,
      name: values.name,
      slug: values.slug,
      description: values.description,
      categoryId: values.categoryId,
      status: values.status,
      versions: values.versions.map(({ onHand, ...version }) =>
        version.id ? version : { ...version, onHand },
      ),
      scenario,
    };
  }

  function announceSaved(name: string) {
    toast.showToast(formatMessage(t.bar.savedToast, { name: isolate(name) }), null);
    router.push(routes.vendor.products(locale));
  }

  function showFieldConflict(result: SaveFailure): boolean {
    if (result.code === "ADDRESS_TAKEN") {
      form.setError("slug", {
        type: "server",
        message: formatMessage(t.fields.addressTaken, { suggestion: result.suggestion }),
      });
      conflictField.current = "slug";
      return true;
    }
    if (result.code === "SKU_TAKEN") {
      const message = formatMessage(t.fields.skuTaken, {
        product: isolate(result.productName),
      });
      // Several options are a read-only list, with no SKU field to mark.
      if (form.getValues("versions").length > 1) {
        setFailure(message);
        return true;
      }
      form.setError("versions.0.sku", { type: "server", message });
      conflictField.current = "sku";
      return true;
    }
    return false;
  }

  async function send(values: ProductFormValues) {
    setFailure(null);
    setSaving(true);
    try {
      const result = await saveProduct(inputFrom(values));
      if (result.ok) {
        setShowSummary(false);
        productForm.startAgain(values);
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
    if (saving || readOnly) return;
    setShowSummary(true);
    void form.handleSubmit(send, (invalid) => errors.focusFirstError(invalid))();
  }

  return { saving, failure, showSummary, submit };
}
