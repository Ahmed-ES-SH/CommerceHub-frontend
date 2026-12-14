"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* How far a photo's upload is, over the dimmed photo: in words and as a bar. */
export default function ProductFormPhotoProgress({
  number,
  percent,
}: {
  number: number;
  percent: number;
}) {
  const t = useTranslation("productForm.photos");

  return (
    <div className="absolute inset-x-2 bottom-2 flex flex-col gap-1.5 rounded-lg bg-canvas-white p-2.5">
      <p className="tnum m-0 text-[0.82rem] font-semibold text-night-ink">
        {formatMessage(t.uploading, { percent })}
      </p>
      <div
        role="progressbar"
        aria-label={formatMessage(t.uploadingPhoto, { number })}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2 overflow-hidden rounded-full bg-pavement-deep"
      >
        <div className="h-full rounded-full bg-awning-cobalt" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
