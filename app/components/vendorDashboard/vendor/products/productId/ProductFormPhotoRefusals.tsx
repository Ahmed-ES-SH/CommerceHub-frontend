"use client";

import FieldError from "@/app/components/global/form/FieldError";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { PhotoRefusals } from "@/app/hooks/dashboard/useProductFormPhotos";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PRODUCT_PHOTO_MAX_MB } from "@/app/lib/dashboard/productPhoto";

/* The files of the last pick that were not added, and why (build notes 6, Messages). */
export default function ProductFormPhotoRefusals({ refusals }: { refusals: PhotoRefusals }) {
  const t = useTranslation("productForm.photos");
  const locale = useLocale();
  const { refused, overLimit } = refusals;

  return (
    <div role="alert" className="flex flex-col gap-2 [overflow-wrap:anywhere] empty:hidden">
      {refused.map(({ fileName, reason }, index) => (
        <FieldError key={`${index}-${fileName}`}>
          {richMessage(formatMessage(t.refused[reason], { max: PRODUCT_PHOTO_MAX_MB }), {
            file: <bdi>{fileName}</bdi>,
          })}
        </FieldError>
      ))}
      {overLimit > 0 && <FieldError>{formatPlural(t.overLimit, overLimit, locale)}</FieldError>}
    </div>
  );
}
