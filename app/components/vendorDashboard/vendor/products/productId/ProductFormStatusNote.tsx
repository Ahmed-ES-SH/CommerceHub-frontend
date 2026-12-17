"use client";

import { Clock } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/* The sentence next to Status: a waiting store's products appear after approval. */
export default function ProductFormStatusNote({ store }: { store: VendorStore }) {
  const t = useTranslation("productForm.statusNote");
  if (store.status !== "pending") return null;

  return (
    <p className="m-0 flex items-start gap-2 text-[0.9rem] text-dusk-ink">
      <Clock className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
      {t.storeWaiting}
    </p>
  );
}
