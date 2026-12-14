"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";

const fieldOptions = { shouldDirty: true, shouldValidate: true };

/*
  The four fields of a version, by its place in the list, and the messages
  that depend on another field.
*/
export default function useProductFormVersions(form: UseFormReturn<ProductFormValues>) {
  function setVersionSku(index: number, value: string) {
    form.setValue(`versions.${index}.sku`, value, { shouldDirty: true });
    // Two options can't share a SKU, so the others' messages follow. An empty
    // one isn't checked before its turn, and a message from the server stays.
    const followers = form.getValues("versions").flatMap((version, other) => {
      const name = `versions.${other}.sku` as const;
      if (other === index) return [name];
      if (version.status === "archived" || version.sku.trim() === "") return [];
      return form.getFieldState(name).error?.type === "server" ? [] : [name];
    });
    void form.trigger(followers);
  }

  function setVersionPrice(index: number, cents: number | null) {
    form.setValue(`versions.${index}.priceCents`, cents, fieldOptions);
    // The old price is checked against the price, so its message follows too.
    void form.trigger(`versions.${index}.compareAtPriceCents`);
  }

  function setVersionCompareAt(index: number, cents: number | null) {
    form.setValue(`versions.${index}.compareAtPriceCents`, cents, fieldOptions);
  }

  function setVersionStock(index: number, value: number) {
    form.setValue(`versions.${index}.onHand`, value, fieldOptions);
  }

  return { setVersionSku, setVersionPrice, setVersionCompareAt, setVersionStock };
}
