"use client";

import { useState, type CSSProperties } from "react";
import { Store } from "lucide-react";
import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import { sizedPhotoUrl } from "@/app/helpers/global/sizedPhotoUrl";
import { storeColors } from "@/app/helpers/global/storeColors";
import type { CategoryRef, StoreCard, StoreHeroImage, StoreTheme } from "@/app/lib/global/catalogTypes";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import { cn } from "@/app/lib/global/utils";

/** What the picture needs of a store. Shopper, vendor and admin records all fit. */
type StorePhotoStore = {
  /** A vendor's settings hold only the main color; the light ones are worked out from it. */
  theme: Pick<StoreTheme, "primary_color"> & Partial<Pick<StoreTheme, "text_color" | "tint_color">>;
  hero_image?: Pick<StoreHeroImage, "url" | "is_stand_in"> | null;
  logo?: StoreCard["logo"];
  category?: Pick<CategoryRef, "slug"> | null;
};

/** Up to this width in CSS pixels the line icons need a heavier stroke to stay readable. */
const SMALL_TILE = 64;

type StorePhotoProps = {
  store: StorePhotoStore;
  /** The widest the picture gets, in CSS pixels. */
  size: number;
  /** The size and the corners, e.g. "h-18 w-24 rounded-[14px] max-sm:size-16". */
  className: string;
};

/*
  A store's picture on its row, card or tile (DESIGN.md, Store photos): its
  photo, else its logo whole on white, else its category's line icon on its
  tint. A stand-in photo is not the store's own, so the logo goes before it. A
  picture that fails to load gives way to the next. The alt text is empty
  because the store's name always stands next to it.
*/
export default function StorePhoto({ store, size, className }: StorePhotoProps) {
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const logoUrl = unlessFailed(store.logo?.urls);
  const logoFirst = store.hero_image?.is_stand_in === true && logoUrl !== null;
  const photoUrl = logoFirst ? null : unlessFailed(store.hero_image?.url);
  const small = size <= SMALL_TILE;
  const icon = store.category ? storeCategoryIcon(store.category.slug) : null;

  function unlessFailed(url: string | undefined) {
    return url && !failedUrls.includes(url) ? url : null;
  }

  function skip(url: string) {
    setFailedUrls((urls) => [...urls, url]);
  }

  function renderPicture() {
    if (photoUrl) {
      return (
        <Image
          key={photoUrl}
          src={sizedPhotoUrl(photoUrl, size)}
          alt=""
          fill
          sizes={`${size}px`}
          className="object-cover"
          onError={() => skip(photoUrl)}
        />
      );
    }
    if (logoUrl) {
      return (
        <span className="absolute inset-0 rounded-[inherit] border border-kerb-line bg-canvas-white">
          <Image
            key={logoUrl}
            src={logoUrl}
            alt=""
            fill
            unoptimized
            sizes={`${size}px`}
            className="object-contain p-[10%]"
            onError={() => skip(logoUrl)}
          />
        </span>
      );
    }
    return (
      <span className="absolute inset-0 grid place-items-center text-store-tx">
        {icon ? (
          <ProductIcon name={icon} stroke={small ? 6.5 : 4.5} className="h-3/5 w-[46%]" />
        ) : (
          <Store aria-hidden="true" focusable="false" strokeWidth={small ? 1.75 : 1.25} className="h-1/2 w-[46%]" />
        )}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={lightColors(store.theme)}
      className={cn("relative block flex-none overflow-hidden bg-store-tint", className)}
    >
      {renderPicture()}
    </span>
  );
}

function lightColors({ primary_color, text_color, tint_color }: StorePhotoStore["theme"]): CSSProperties {
  const colors = text_color && tint_color ? { text_color, tint_color } : storeColors(primary_color);
  return { "--store-tx": colors.text_color, "--store-tint": colors.tint_color } as CSSProperties;
}
