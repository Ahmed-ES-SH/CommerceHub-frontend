"use client";

import { useState } from "react";
import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import { sizedPhotoUrl } from "@/app/helpers/global/sizedPhotoUrl";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type ProductPhotoProps = {
  product: ProductCard;
  /** The widest the photo gets, in CSS pixels. */
  size: number;
};

/*
  A product's photo, filling its positioned parent. The parent's tint shows
  while it loads; a product with no photo, or one that fails, shows its
  store's category icon. The alt text is empty because the product's name
  always stands next to it.
*/
export default function ProductPhoto({ product, size }: ProductPhotoProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const { image } = product;

  if (!image || image.url === failedUrl) {
    const icon = storeCategoryIcon(product.store.category.slug) ?? product.icon;
    return (
      <span className="grid size-full place-items-center">
        <ProductIcon name={icon} className="w-[46%] text-store-tx" />
      </span>
    );
  }

  return (
    <Image
      src={sizedPhotoUrl(image.url, size)}
      alt=""
      fill
      sizes={`${size}px`}
      className="object-cover"
      onError={() => setFailedUrl(image.url)}
    />
  );
}
