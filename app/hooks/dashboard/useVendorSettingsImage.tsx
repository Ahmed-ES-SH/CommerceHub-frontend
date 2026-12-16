"use client";

import { useRef } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import useImagePreview from "@/app/hooks/dashboard/useImagePreview";
import type { VendorSettingsValues } from "@/app/lib/dashboard/vendorSettingsSchema";

const REMOVE_FIELD = { photo: "removePhoto", logo: "removeLogo" } as const;

/*
  One image of Store settings: the saved one, a new file that waits for a
  save, or none. A file that can't be used never hides the saved image.
*/
export default function useVendorSettingsImage(
  form: UseFormReturn<VendorSettingsValues>,
  field: keyof typeof REMOVE_FIELD,
  savedUrl: string | null,
) {
  const removeField = REMOVE_FIELD[field];
  const inputRef = useRef<HTMLInputElement>(null);
  const preview = useImagePreview();
  const [file, removed] = useWatch({ control: form.control, name: [field, removeField] });
  const error = form.formState.errors[field]?.message;

  function showImage(next: File | null) {
    preview.showFile(next);
    form.setValue(field, next, { shouldDirty: true, shouldValidate: true });
  }

  function pick(next: File | null) {
    showImage(next);
    form.setValue(removeField, false, { shouldDirty: true });
  }

  function remove() {
    showImage(null);
    // A picked file is only dropped; only a saved image is marked for removal.
    form.setValue(removeField, file == null && savedUrl !== null, { shouldDirty: true });
  }

  function shownUrl() {
    if (removed) return null;
    return error ? savedUrl : (preview.url ?? savedUrl);
  }

  return {
    inputRef,
    file,
    removed,
    error,
    url: shownUrl(),
    pick,
    remove,
    dropFile: () => preview.showFile(null),
  };
}

export type VendorSettingsImageState = ReturnType<typeof useVendorSettingsImage>;
