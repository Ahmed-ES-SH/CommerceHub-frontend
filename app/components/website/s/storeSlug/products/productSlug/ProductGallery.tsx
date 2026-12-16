"use client";

import { useState } from "react";
import Image from "next/image";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ImageResource, ProductPage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import ProductIcon from "@/app/components/global/ProductIcon";

type Props = { product: ProductPage; locale: Locale };

export default function ProductGallery({ product, locale }: Props) {
  const t = useTranslation("product");
  const [selected, setSelected] = useState<ImageResource | null>(product.images[0] ?? null);

  if (!product.images.length) {
    return (
      <div
        role="img"
        className="grid aspect-[4/3] place-items-center rounded-xl bg-canvas-white lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-square"
        aria-label={t.noPhotos}
      >
        <ProductIcon name={product.icon} className="w-2/5 text-store-tx" />
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 lg:col-start-1 lg:row-span-2 lg:row-start-1">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-canvas-white lg:aspect-square">
        {selected && (
          <Image
            src={selected.url}
            alt={selected.alt_text}
            fill
            sizes="(max-width: 720px) 100vw, 48vw"
            className="object-cover"
          />
        )}
      </div>
      {product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              aria-label={formatMessage(t.viewPhoto, {
                number: formatNumber(index + 1, locale),
                total: formatNumber(product.images.length, locale),
              })}
              aria-pressed={selected?.id === image.id}
              onClick={() => setSelected(image)}
              className={`relative aspect-square overflow-hidden rounded-md border-2 bg-canvas-white ${
                selected?.id === image.id ? "border-night-ink" : "border-transparent"
              }`}
            >
              <Image src={image.url} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
