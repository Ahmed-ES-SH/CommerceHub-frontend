"use client";

import { useRef } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import useImagePreview from "@/app/hooks/dashboard/useImagePreview";
import type { CreateStoreValues } from "@/app/lib/dashboard/createStoreSchema";

/** The photo and the logo of a new store: the picked files and their previews. */
export function useCreateStoreImages(form: UseFormReturn<CreateStoreValues>) {
  return {
    photo: useCreateStoreImage(form, "photo"),
    logo: useCreateStoreImage(form, "logo"),
  };
}

function useCreateStoreImage(form: UseFormReturn<CreateStoreValues>, field: "photo" | "logo") {
  const inputRef = useRef<HTMLInputElement>(null);
  const preview = useImagePreview();
  const file = useWatch({ control: form.control, name: field });
  const error = form.formState.errors[field]?.message;

  function change(next: File | null) {
    preview.showFile(next);
    form.setValue(field, next, { shouldDirty: true, shouldValidate: true });
  }

  return {
    inputRef,
    picked: file !== null,
    // A file that can't be used is not shown as if it were the store's image.
    url: error ? null : preview.url,
    error,
    change,
  };
}
