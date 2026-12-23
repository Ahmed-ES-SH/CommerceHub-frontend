"use client";

import PillButton from "@/app/components/global/PillButton";
import type { SaveNotice } from "@/app/hooks/dashboard/useProductFormSave";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  What a save that did not finish says above the form. "Try again" sends the
  form again, and only what the product doesn't hold yet goes out.
*/
export default function ProductFormSaveFailure({ failure }: { failure: SaveNotice }) {
  const t = useTranslation("productForm.failures");

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-[10px] border-2 border-error-brick p-4"
    >
      <p className="m-0 font-semibold [overflow-wrap:anywhere] text-error-brick">{failure.text}</p>
      {failure.retry && (
        <PillButton type="submit" variant="lineSmall">
          {t.tryAgain}
        </PillButton>
      )}
    </div>
  );
}
