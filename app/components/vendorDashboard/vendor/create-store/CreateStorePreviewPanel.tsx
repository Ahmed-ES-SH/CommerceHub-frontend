"use client";

import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import VendorStoreBag from "@/app/components/vendorDashboard/shared/VendorStoreBag";
import VendorStoreDirectory from "@/app/components/vendorDashboard/shared/VendorStoreDirectory";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

/*
  The store as shoppers will see it (build notes 08): the front, the bag and
  the row in the street directory. On a wide page it stays in sight beside
  the form; a phone leaves out the bag. The store's own colors and face are
  the only thing of the store on this page (DESIGN.md, Two Layers Rule).
  Needs the store layer on an ancestor.
*/
export default function CreateStorePreviewPanel({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { name, description, color, face, images } = form;
  const previewName = name.trim() || t.preview.defaultName;
  const label = "text-[0.9rem] font-semibold text-ink-haze";
  const tile = "flex min-w-0 flex-col gap-3 rounded-xl bg-ink-raised p-4";

  return (
    <section
      aria-labelledby="create-store-preview"
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-5 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
    >
      <h2
        id="create-store-preview"
        className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]"
      >
        {t.panels.shopfront}
      </h2>
      <StoreFrontPreview
        name={previewName}
        color={color}
        face={face}
        openingSoon={t.preview.openingSoon}
        photoUrl={images.photo.url}
        className="h-72 w-full px-2"
      />
      <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div className={`${tile} max-sm:hidden`}>
          <span className={label}>{t.preview.bag}</span>
          <VendorStoreBag name={previewName} color={color} face={face} handle="tote" />
        </div>
        <div className={tile}>
          <span className={label}>{t.preview.directory}</span>
          <div className="my-auto">
            <VendorStoreDirectory
              name={previewName}
              description={description.trim()}
              color={color}
              face={face}
              photoUrl={images.photo.url}
              logoUrl={images.logo.url}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
