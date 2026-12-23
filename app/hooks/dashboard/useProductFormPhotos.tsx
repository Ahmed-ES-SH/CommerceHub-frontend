"use client";

import { useCallback, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { photoFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { createPhotoFiles, type PhotoUpload } from "@/app/helpers/dashboard/productPhotoFiles";
import {
  movePhoto,
  removePhoto,
  sortPickedFiles,
  withPhotoId,
  type PhotoPick,
} from "@/app/helpers/dashboard/productPhotoList";
import type { PhotoUploadHost } from "@/app/helpers/dashboard/productSaveRun";
import {
  PRODUCT_PHOTOS_MAX,
  type ProductFormPhoto,
  type ProductFormValues,
} from "@/app/lib/dashboard/productFormSchema";

export type ProductFormPhotoView = ProductFormPhoto & Pick<PhotoUpload, "state" | "percent">;
export type PhotoRefusals = Pick<PhotoPick<File>, "refused" | "overLimit">;

const NOTHING_REFUSED: PhotoRefusals = { refused: [], overLimit: 0 };

/*
  The photos of the product form (build notes 6, Photos): the list in the
  form's values, with the picked files beside it. A picked photo stays on this
  device until the product is saved. The rules are in
  app/helpers/dashboard/productPhotoList.ts, the files and the previews in
  productPhotoFiles.ts.
*/
export default function useProductFormPhotos({
  form,
  focus,
}: {
  form: UseFormReturn<ProductFormValues>;
  focus: (ids: readonly string[]) => void;
}) {
  // Next.js can keep another product form in the page, hidden, so the ids of
  // this one carry its own mark.
  const formId = useId();
  const addId = `${formId}-add-photos`;
  const photosMade = useRef(0);
  const photos = useWatch({ control: form.control, name: "photos" });
  const [refusals, setRefusals] = useState(NOTHING_REFUSED);
  // The number makes the same place twice in a row a new message to announce.
  const [moved, setMoved] = useState<{ number: number; place: number } | null>(null);

  const write = (next: ProductFormPhoto[]) => form.setValue("photos", next, { shouldDirty: true });

  const [files] = useState(createPhotoFiles);
  const uploadOf = useSyncExternalStore(files.subscribe, files.read, files.read);

  /** What a save needs of the photos. */
  const host = useMemo<PhotoUploadHost>(
    () => ({
      fileOf: files.fileOf,
      uploading: files.uploading,
      failed: files.failed,
      uploaded: (key, { id }) => {
        files.uploaded(key);
        form.setValue("photos", withPhotoId(form.getValues("photos"), key, id), {
          shouldDirty: true,
        });
      },
    }),
    [files, form],
  );

  // The preview comes from the files: the form's own url stays as it was
  // picked, so a page that comes back with new previews has no new changes.
  const list: ProductFormPhotoView[] = photos.map((photo) => ({
    ...photo,
    url: uploadOf[photo.key]?.url || photo.url,
    state: uploadOf[photo.key]?.state ?? "done",
    percent: uploadOf[photo.key]?.percent ?? 100,
  }));

  function add(picked: File[]) {
    const before = form.getValues("photos");
    const { accepted, ...notAdded } = sortPickedFiles(picked, before.length);
    setRefusals(notAdded);
    if (accepted.length === 0) return;
    const added = accepted.map((file) => {
      photosMade.current += 1;
      const key = `${formId}-photo-${photosMade.current}`;
      return { key, id: null, url: files.add(key, file), fileName: file.name };
    });
    write([...before, ...added]);
    // The last free place takes the upload square away, and the focus with it.
    if (before.length + added.length === PRODUCT_PHOTOS_MAX) focus([addId]);
  }

  /** Gives back whether the photo has a new place. */
  function move(key: string, place: number): boolean {
    const before = form.getValues("photos");
    const next = movePhoto(before, key, place);
    if (next === before) return false;
    write(next);
    setMoved((last) => ({ number: (last?.number ?? 0) + 1, place: place + 1 }));
    return true;
  }

  /** With the buttons: the focus stays on the one used, or goes to the other once that one is off. */
  function moveBy(key: string, step: -1 | 1) {
    const before = form.getValues("photos");
    const place = before.findIndex((photo) => photo.key === key) + step;
    if (!move(key, place)) return;
    const isFirst = place === 0;
    const isLast = place === before.length - 1;
    const canRepeat = step === -1 ? !isFirst : !isLast;
    const direction = canRepeat === (step === -1) ? "earlier" : "later";
    focus([photoFieldId(key, direction)]);
  }

  function makeMain(key: string) {
    if (!move(key, 0)) return;
    focus([photoFieldId(key, "tile")]);
  }

  function remove(key: string) {
    const next = removePhoto(form.getValues("photos"), key);
    files.remove(key);
    write(next.photos);
    setMoved(null);
    focus([next.nextKey ? photoFieldId(next.nextKey, "remove") : addId]);
  }

  /** After a read: the upload that got no answer turned out to be there. */
  function settleLost(read: ProductFormPhoto[]) {
    const key = files.lostKey();
    if (key && read.some((photo) => photo.key === key && photo.id)) files.uploaded(key);
  }

  /** After a save: what isn't in the form any more is let go, and the messages with it. */
  const startAgain = useCallback(
    (saved: ProductFormPhoto[]) => {
      files.keepOnly(saved.map((photo) => photo.key));
      setRefusals(NOTHING_REFUSED);
      setMoved(null);
    },
    [files],
  );

  return {
    list,
    addId,
    full: list.length >= PRODUCT_PHOTOS_MAX,
    uploadingCount: list.filter((photo) => photo.state === "uploading").length,
    refusals,
    moved,
    host,
    lostKey: files.lostKey,
    add,
    move,
    moveBy,
    makeMain,
    remove,
    settleLost,
    startAgain,
  };
}

export type ProductFormPhotosState = ReturnType<typeof useProductFormPhotos>;
