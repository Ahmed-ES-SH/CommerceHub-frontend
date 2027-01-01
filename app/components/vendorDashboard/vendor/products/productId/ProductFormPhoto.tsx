"use client";

import { GripVertical, Star } from "lucide-react";
import Image from "next/image";
import ProductFormPhotoActions from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotoActions";
import ProductFormPhotoProgress from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotoProgress";
import { isPickedPhoto } from "@/app/helpers/dashboard/isPickedPhoto";
import { photoFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type {
  ProductFormPhotosState,
  ProductFormPhotoView,
} from "@/app/hooks/dashboard/useProductFormPhotos";
import type { DragTile } from "@/app/hooks/dashboard/useDragReorder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  One photo with its buttons. The whole tile can be dragged; the handle only
  shows that it can, because the buttons below do the same with the keyboard
  and on a touch screen.
*/
export default function ProductFormPhoto({
  photo,
  productName,
  index,
  last,
  actions,
  removeBlockedBy,
  drag,
}: {
  photo: ProductFormPhotoView;
  productName: string;
  index: number;
  last: boolean;
  /** Left out when the photos can only be seen. */
  actions?: ProductFormPhotosState;
  /** The id of the line that says why the photo can't be removed. Left out when it can. */
  removeBlockedBy?: string;
  /** Left out when the photo can't be dragged. */
  drag?: DragTile;
}) {
  const t = useTranslation("productForm.photos");
  const number = index + 1;
  const alt = productName
    ? formatMessage(t.photoAlt, { name: isolate(productName), number })
    : formatMessage(t.photo, { number });

  return (
    <li
      id={photoFieldId(photo.key, "tile")}
      tabIndex={-1}
      {...drag?.handlers}
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 rounded-[14px] sm:w-36",
        drag && "cursor-grab",
        drag?.dragged && "opacity-50",
        drag?.target && "outline-3 outline-offset-4 outline-awning-cobalt outline-dashed",
      )}
    >
      <div
        className={cn(
          "relative aspect-square w-full overflow-hidden rounded-[14px] border border-kerb-line bg-pavement sm:size-36",
          photo.state === "uploading" && "bg-night-ink",
          photo.state === "failed" && "border-2 border-error-brick",
        )}
      >
        <Image
          src={photo.url}
          alt={alt}
          fill
          sizes="(min-width: 640px) 144px, 50vw"
          unoptimized={isPickedPhoto(photo.url)}
          draggable={false}
          className={cn("object-cover", photo.state !== "done" && "opacity-45")}
        />
        {index === 0 && (
          <span className="absolute start-2 bottom-2 max-w-[calc(100%-1rem)] rounded-full bg-night-ink px-2.5 py-1 text-[0.8rem] font-semibold text-canvas-white">
            {t.main}
          </span>
        )}
        {index > 0 && actions && (
          <button
            type="button"
            id={photoFieldId(photo.key, "main")}
            aria-label={formatMessage(t.makeMain, { number })}
            onClick={() => actions.makeMain(photo.key)}
            className="absolute start-2 bottom-2 inline-grid size-11 cursor-pointer place-items-center rounded-full border border-kerb-line bg-canvas-white text-night-ink transition-colors duration-150 hover:bg-pavement"
          >
            <Star className="size-5" aria-hidden="true" focusable="false" />
          </button>
        )}
        {drag && (
          <span className="absolute end-2 top-2 grid size-7 place-items-center rounded-full border border-kerb-line bg-canvas-white text-night-ink max-sm:hidden pointer-coarse:hidden">
            <GripVertical className="size-4" aria-hidden="true" focusable="false" />
          </span>
        )}
        {photo.state === "uploading" && (
          <ProductFormPhotoProgress number={number} percent={Math.round(photo.percent)} />
        )}
      </div>
      {actions && (
        <ProductFormPhotoActions
          photo={photo}
          index={index}
          last={last}
          actions={actions}
          removeBlockedBy={removeBlockedBy}
        />
      )}
    </li>
  );
}
