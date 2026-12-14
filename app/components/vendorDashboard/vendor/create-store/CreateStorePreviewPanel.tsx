"use client";

import type { CSSProperties } from "react";
import BagShape from "@/app/components/global/BagShape";
import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { storeColors } from "@/app/helpers/global/storeColors";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import { storeInitials } from "@/app/lib/dashboard/createStoreOptions";
import { storeNameStyle } from "@/app/lib/global/storeFaces";

/*
  The shopfront as shoppers will see it (build notes 08): the front, the bag
  and the row in the street directory. The store's own colors and face are
  the only thing of the store on this page (DESIGN.md, Two Layers Rule).
*/
export default function CreateStorePreviewPanel({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { name, description, color, face } = form;
  const colors = storeColors(color);
  const theme = {
    "--store-c": colors.primary_color,
    "--store-on": colors.on_color,
    "--store-tx": colors.text_color,
    "--store-tint": colors.tint_color,
  } as CSSProperties;
  const previewName = name.trim() || t.preview.defaultName;

  return (
    <section
      style={theme}
      className="flex flex-col gap-6 rounded-2xl bg-night-ink p-8 text-canvas-white max-sm:p-5"
    >
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.shopfront}
      </h2>
      <StoreFrontPreview
        name={previewName}
        color={color}
        face={face}
        openingSoon={t.preview.openingSoon}
        className="h-[340px] w-full"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-xl bg-ink-raised p-5">
          <span className="text-[0.9rem] font-semibold text-ink-haze">{t.preview.bag}</span>
          <div className="relative mx-auto h-[150px] w-[132px]">
            <BagShape handle="tote" width={132} height={150} />
            <bdi
              className="absolute inset-x-0 bottom-8 z-2 px-3 text-center leading-tight"
              style={{ color: colors.on_color, ...storeNameStyle(face, "bag") }}
            >
              {previewName}
            </bdi>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-xl bg-ink-raised p-5">
          <span className="text-[0.9rem] font-semibold text-ink-haze">{t.preview.directory}</span>
          <div className="flex flex-1 items-start gap-3 rounded-[10px] bg-canvas-white p-4 text-night-ink">
            <span aria-hidden="true" className="w-1.5 self-stretch rounded-full bg-store" />
            <span
              aria-hidden="true"
              className="flex size-11 flex-none items-center justify-center rounded-[10px] bg-store text-[0.95rem] font-bold text-store-on"
            >
              {storeInitials(previewName)}
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <bdi
                className="text-[1.08rem] leading-tight text-store-tx"
                style={storeNameStyle(face, "productTag")}
              >
                {previewName}
              </bdi>
              <span className="text-[0.82rem] leading-snug text-dusk-ink">{description.trim()}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
