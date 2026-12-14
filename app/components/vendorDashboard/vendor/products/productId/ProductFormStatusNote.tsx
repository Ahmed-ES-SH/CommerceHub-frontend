"use client";

import { Camera, Clock } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The sentences next to Status (build notes 6): a waiting store's products
  appear after approval, and a product without a photo shows its line icon.
*/
export default function ProductFormStatusNote({
  store,
  hasPhoto,
}: {
  store: VendorStore;
  hasPhoto: boolean;
}) {
  const t = useTranslation("productForm.statusNote");
  if (store.status !== "pending" && hasPhoto) return null;

  return (
    <div className="flex flex-col gap-1.5 text-[0.9rem] text-dusk-ink">
      {store.status === "pending" && (
        <p className="m-0 flex items-start gap-2">
          <Clock className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
          {t.storeWaiting}
        </p>
      )}
      {!hasPhoto && (
        <p className="m-0 flex items-start gap-2">
          <Camera className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
          {t.addPhoto}
        </p>
      )}
    </div>
  );
}
