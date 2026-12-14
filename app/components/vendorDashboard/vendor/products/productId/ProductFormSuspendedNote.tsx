"use client";

import { Pause } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  A suspended store's product page (build notes 6): every field is read-only
  and there is no save bar, so the page says why.
*/
export default function ProductFormSuspendedNote() {
  const t = useTranslation("productForm.suspended");

  return (
    <section
      role="status"
      className="flex items-start gap-3 rounded-xl border-2 border-error-brick bg-canvas-white p-5"
    >
      <Pause className="mt-0.5 size-5 flex-none text-error-brick" aria-hidden="true" focusable="false" />
      <p className="m-0 text-[0.95rem] leading-relaxed text-dusk-ink">{t.note}</p>
    </section>
  );
}
