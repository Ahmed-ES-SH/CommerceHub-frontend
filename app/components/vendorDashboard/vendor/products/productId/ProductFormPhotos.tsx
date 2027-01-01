"use client";

import { useId } from "react";
import ProductFormPhoto from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhoto";
import ProductFormPhotoPicker from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotoPicker";
import ProductFormPhotoRefusals from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotoRefusals";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { ProductFormPhotosState } from "@/app/hooks/dashboard/useProductFormPhotos";
import { useDragReorder } from "@/app/hooks/dashboard/useDragReorder";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** A type of our own, so a photo dropped on a text field types nothing into it. */
const PHOTO_DRAG_TYPE = "application/x-product-photo";

/*
  Photos (build notes 6): the product's photos in order, the main one first,
  and the square that adds more. A suspended store only sees the photos. The
  demo seller can order them; adding and removing are off, and a line says why.
*/
export default function ProductFormPhotos({
  photos,
  productName,
  readOnly,
  locked,
  demoSeller,
}: {
  photos: ProductFormPhotosState;
  productName: string;
  readOnly: boolean;
  /** While the product is being saved. Dragging doesn't follow the disabled fieldset. */
  locked: boolean;
  demoSeller: boolean;
}) {
  const t = useTranslation("productForm.photos");
  const locale = useLocale();
  const { list, moved } = photos;
  const drag = useDragReorder(PHOTO_DRAG_TYPE, photos.move);
  const demoNoteId = useId();
  /** The line that says why adding and removing are off, for the controls it is about. */
  const blockedBy = demoSeller ? demoNoteId : undefined;

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
          {t.title}
        </h2>
        <p className="m-0 text-[0.95rem] text-dusk-ink">{t.note}</p>
        {!readOnly && !demoSeller && list.length === 0 && (
          <p className="m-0 text-[0.95rem] text-dusk-ink">{t.addNote}</p>
        )}
        {!readOnly && demoSeller && (
          <p id={demoNoteId} className="m-0 text-[0.95rem] font-semibold text-night-ink">
            {t.demo}
          </p>
        )}
      </div>

      {readOnly && list.length === 0 ? (
        <p className="m-0 text-[0.95rem] text-dusk-ink">{t.none}</p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-2 items-start gap-3 p-0 sm:flex sm:flex-wrap">
          {list.map((photo, index) => (
            <ProductFormPhoto
              key={photo.key}
              photo={photo}
              productName={productName}
              index={index}
              last={index === list.length - 1}
              actions={readOnly ? undefined : photos}
              removeBlockedBy={blockedBy}
              drag={readOnly || locked ? undefined : drag.tile(photo.key, index)}
            />
          ))}
          {!readOnly && !photos.full && (
            <li className="min-w-0">
              <ProductFormPhotoPicker
                id={photos.addId}
                locked={locked || demoSeller}
                describedBy={blockedBy}
                dashed={list.length === 0}
                onPick={photos.add}
              />
            </li>
          )}
        </ul>
      )}

      {!readOnly && (
        <>
          {photos.full && (
            <p id={photos.addId} tabIndex={-1} className="m-0 text-[0.95rem] font-semibold">
              {t.full}
            </p>
          )}
          <ProductFormPhotoRefusals refusals={photos.refusals} />
          <p role="status" className="sr-only">
            {moved && (
              <span key={moved.number}>
                {formatMessage(t.place, {
                  number: formatNumber(moved.place, locale),
                  total: formatNumber(list.length, locale),
                })}
              </span>
            )}
          </p>
        </>
      )}
    </section>
  );
}
