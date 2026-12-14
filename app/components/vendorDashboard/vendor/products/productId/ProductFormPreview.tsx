"use client";

import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import Money from "@/app/components/global/Money";
import { categoryIcon } from "@/app/lib/dashboard/productFormOptions";
import { storeFaces } from "@/app/lib/global/storeFaces";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";

/*
  What shoppers see (build notes 6): the card follows the typed values, in the
  store's colours. A saved photo comes first; with no photo the chosen
  category's line icon stands in, and "jar" when no category fits.
*/
export default function ProductFormPreview({ form }: { form: ProductFormState }) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  const version = form.versions?.[0];
  const category = form.categories.find((option) => option.id === form.categoryId);
  const image = form.product?.images[0] ?? null;
  const name = (form.name ?? "").trim() || t.preview.defaultName;
  const price = version?.priceCents ?? null;
  const compareAt = version?.compareAtPriceCents ?? null;
  const storeFace = storeFaces[form.theme.face];

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-8 max-sm:p-5 lg:sticky lg:top-6 lg:self-start">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.preview}
      </h2>
      <div style={storeThemeStyle(form.theme)} className="flex flex-col gap-4">
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[14px] border-t-[10px] border-store bg-store-tint">
          {image ? (
            <Image
              src={image.url}
              alt={image.alt_text}
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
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
    </section>
  );
}
