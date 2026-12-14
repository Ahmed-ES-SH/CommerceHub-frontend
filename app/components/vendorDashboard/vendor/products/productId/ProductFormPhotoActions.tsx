"use client";

import { ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import FieldError from "@/app/components/global/form/FieldError";
import PillButton from "@/app/components/global/PillButton";
import { photoFieldId } from "@/app/helpers/dashboard/productFormFieldIds";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { richMessage } from "@/app/helpers/global/richMessage";
import type {
  ProductFormPhotosState,
  ProductFormPhotoView,
} from "@/app/hooks/dashboard/useProductFormPhotos";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const ICON_BUTTON =
  "inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-night-ink transition-colors duration-150 hover:bg-pavement disabled:pointer-events-none disabled:opacity-50";

/*
  What can be done with a photo: move it one place, remove it, and upload it
  again when that failed. Moves follow the reading order, so the arrows flip
  in Arabic.
*/
export default function ProductFormPhotoActions({
  photo,
  index,
  last,
  actions,
}: {
  photo: ProductFormPhotoView;
  index: number;
  last: boolean;
  actions: ProductFormPhotosState;
}) {
  const t = useTranslation("productForm.photos");
  const { key, fileName, state } = photo;
  const number = index + 1;

  return (
    <div className="flex flex-col gap-2">
      <div role="alert" className="[overflow-wrap:anywhere] empty:hidden">
        {state === "failed" && (
          <FieldError>{richMessage(t.failed, { file: <bdi>{fileName}</bdi> })}</FieldError>
        )}
      </div>
      {state === "failed" && (
        <PillButton
          id={photoFieldId(key, "retry")}
          aria-label={formatMessage(t.tryAgainPhoto, { number })}
          onClick={() => actions.retry(key)}
          className="h-auto min-h-11 max-w-full self-start py-2 leading-tight whitespace-normal"
        >
          {t.tryAgain}
        </PillButton>
      )}
      <div className="flex flex-wrap items-center gap-x-1">
        <button
          type="button"
          id={photoFieldId(key, "earlier")}
          aria-label={formatMessage(t.moveEarlier, { number })}
          disabled={index === 0}
          onClick={() => actions.moveBy(key, -1)}
          className={ICON_BUTTON}
        >
          <ArrowLeft className="size-5 rtl:rotate-180" aria-hidden="true" focusable="false" />
        </button>
        <button
          type="button"
          id={photoFieldId(key, "later")}
          aria-label={formatMessage(t.moveLater, { number })}
          disabled={last}
          onClick={() => actions.moveBy(key, 1)}
          className={ICON_BUTTON}
        >
          <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" focusable="false" />
        </button>
        <button
          type="button"
          id={photoFieldId(key, "remove")}
          aria-label={formatMessage(t.removePhoto, { number })}
          onClick={() => actions.remove(key)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[0.88rem] font-semibold text-night-ink transition-colors duration-150 hover:bg-pavement"
        >
          <Trash2 className="size-4 shrink-0" aria-hidden="true" focusable="false" />
          {t.remove}
        </button>
      </div>
    </div>
  );
}
