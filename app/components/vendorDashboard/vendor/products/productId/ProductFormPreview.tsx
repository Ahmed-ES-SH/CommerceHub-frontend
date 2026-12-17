"use client";

import { useState } from "react";
import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import Money from "@/app/components/global/Money";
import ProductFormPreviewOptions from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPreviewOptions";
import { categoryIcon } from "@/app/lib/dashboard/productFormOptions";
import { storeFaces } from "@/app/lib/global/storeFaces";
import { isPickedPhoto } from "@/app/helpers/dashboard/isPickedPhoto";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";

/*
  What shoppers see (build notes 6): the card follows the typed values, in the
  store's colours. The main photo comes first, also while it uploads; with no
  photo the chosen category's line icon stands in, and "jar" when no category
  fits. With several options, the chosen one gives the prices.
*/
export default function ProductFormPreview({ form }: { form: ProductFormState }) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  const { active, kinds, mode } = form.options;
  const [chosenKey, setChosenKey] = useState<string | null>(null);
  const version = active.find((option) => option.key === chosenKey) ?? active.at(0);
  const category = form.categories.find((option) => option.id === form.categoryId);
  const photo = form.photos.list.at(0);
  const typedName = (form.name ?? "").trim();
  const name = typedName || t.preview.defaultName;
  const price = version?.priceCents ?? null;
  const compareAt = version?.compareAtPriceCents ?? null;
  const storeFace = storeFaces[form.theme.face];

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.preview}
      </h2>
      <div style={storeThemeStyle(form.theme)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 max-lg:flex-row max-lg:items-center max-lg:gap-3">
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[14px] border-t-[10px] border-store bg-store-tint max-sm:size-16 max-lg:size-24 max-lg:flex-none max-lg:border-t-[6px]">
            {photo ? (
              <Image
                src={photo.url}
                alt={typedName ? isolate(typedName) : t.preview.defaultName}
                fill
                sizes="(min-width: 1080px) 300px, (min-width: 560px) 96px, 64px"
                unoptimized={isPickedPhoto(photo.url)}
                className="object-cover"
              />
            ) : (
              <ProductIcon name={categoryIcon(category?.slug)} className="w-[46%] text-store-tx" />
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <p
              className="m-0 text-[1.05rem] leading-[1.3] font-semibold text-store-tx"
              style={{ fontFamily: storeFace.family, fontWeight: storeFace.weight }}
            >
              <bdi>{name}</bdi>
            </p>
            {price !== null && (
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <Money cents={price} locale={locale} className="text-[1.05rem] font-semibold" />
                {compareAt !== null && compareAt > price && (
                  <Money
                    cents={compareAt}
                    locale={locale}
                    className="text-sm text-dusk-ink line-through"
                  />
                )}
              </div>
            )}
            <p className="m-0 text-[0.8rem] text-dusk-ink">{t.fields.exclTax}</p>
          </div>
        </div>
        {mode === "several" && version && (
          <ProductFormPreviewOptions
            kinds={kinds}
            versions={active}
            chosen={version}
            onChoose={setChosenKey}
          />
        )}
      </div>
    </section>
  );
}
