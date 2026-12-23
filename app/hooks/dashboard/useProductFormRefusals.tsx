"use client";

import { nextFreeSlug } from "@/app/helpers/dashboard/productSaveMessages";
import type { RefusedField } from "@/app/helpers/dashboard/productSaveRun";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";

/** An option's field: the API's name, the form's, and the one the focus knows it by. */
const OPTION_FIELDS = [
  { api: "sku", value: "sku", target: "sku" },
  { api: "price_cents", value: "priceCents", target: "price" },
  { api: "compare_at_price_cents", value: "compareAtPriceCents", target: "compareAt" },
  { api: "on_hand", value: "onHand", target: "stock" },
] as const;

/*
  Puts what the API refused on the field it belongs to, and the focus on the
  first one. The focus waits for the next render, which also ends the saving
  lock: a locked field can't take it.
*/
export default function useProductFormRefusals({
  productForm,
  errors,
}: {
  productForm: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm.fields");
  const { form } = productForm;

  function markOption(api: string, rowKey: string): (() => void) | null {
    const field = OPTION_FIELDS.find((each) => each.api === api);
    const index = form.getValues("versions").findIndex((version) => version.key === rowKey);
    if (!field || index === -1) return null;
    const message = field.value === "sku" ? t.skuInUse : t.refusedValue;
    form.setError(`versions.${index}.${field.value}`, { type: "server", message });
    return () => errors.focusVersion(rowKey, field.target);
  }

  /** A refused rename: the API's "from" is the saved name, "to" the typed one. */
  function markKind(api: string, kindKey: string): (() => void) | null {
    const index = form.getValues("optionKinds").findIndex((kind) => kind.key === kindKey);
    if (index === -1) return null;
    const message = api === "from" ? t.optionNameChanged : t.optionNameRefused;
    form.setError(`optionKinds.${index}.name`, { type: "server", message });
    return () => errors.focusKind(kindKey);
  }

  /** Marks one refusal and gives back how to focus its field, or null when no field can show it. */
  function mark({ field, rowKey, kindKey }: RefusedField): (() => void) | null {
    if (kindKey) return markKind(field, kindKey);
    if (field === "slug") {
      const suggestion = isolate(nextFreeSlug(form.getValues("slug").trim()));
      const message = formatMessage(t.addressTaken, { suggestion });
      form.setError("slug", { type: "server", message });
      return () => errors.focusField("slug");
    }
    if (field === "category_id") {
      form.setError("categoryId", { type: "server", message: t.categoryGone });
      return () => errors.focusField("category");
    }
    if (field === "name" || field === "description") {
      form.setError(field, { type: "server", message: t.refusedValue });
      return () => errors.focusField(field);
    }
    return rowKey ? markOption(field, rowKey) : null;
  }

  /** Whether every refusal is now shown on a field. */
  return function markRefused(refused: RefusedField[]): boolean {
    const focuses = refused.map(mark);
    focuses.find((focus) => focus !== null)?.();
    return refused.length > 0 && focuses.every((focus) => focus !== null);
  };
}
