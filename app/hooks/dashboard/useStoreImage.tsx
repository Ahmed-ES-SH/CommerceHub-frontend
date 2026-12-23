"use client";

import { useRef } from "react";
import useImagePreview from "@/app/hooks/dashboard/useImagePreview";

type StoreImageOptions = {
  /** The image the server holds, or null when it holds none. */
  savedUrl: string | null;
  /** The new file that waits to be saved. */
  file: File | null;
  /** The saved image goes with the next save. */
  removed: boolean;
  error: string | undefined;
  onFile: (file: File | null) => void;
  onRemoved: (removed: boolean) => void;
};

/*
  One image of a store form: the saved one, a new file that waits for a save,
  or none. A file that can't be used never hides the saved image. The form
  keeps the file and the removal; this keeps the preview.
*/
export default function useStoreImage({
  savedUrl,
  file,
  removed,
  error,
  onFile,
  onRemoved,
}: StoreImageOptions) {
  const inputRef = useRef<HTMLInputElement>(null);
  const preview = useImagePreview();

  function showImage(next: File | null) {
    preview.showFile(next);
    onFile(next);
  }

  function pick(next: File | null) {
    showImage(next);
    onRemoved(false);
  }

  function remove() {
    showImage(null);
    // A picked file is only dropped; only a saved image is marked for removal.
    onRemoved(file == null && savedUrl !== null);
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
