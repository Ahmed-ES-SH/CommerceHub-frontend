"use client";

import { Tag } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ProductIcon from "@/app/components/global/ProductIcon";
import { adminCategoryPhoto } from "@/app/lib/dashboard/adminCategoryPhotos";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import { cn } from "@/app/lib/global/utils";

/*
  A main category's photo, or its line icon when it has none or the photo
  doesn't load. `slug` is null for a main category that is still being added.
*/
export default function AdminCategoryPhoto({
  slug,
  sizes,
  className,
  iconClassName,
}: {
  slug: string | null;
  sizes: string;
  className: string;
  iconClassName: string;
}) {
  const photo = slug === null ? null : adminCategoryPhoto(slug);
  const icon = slug === null ? null : storeCategoryIcon(slug);
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);

  return (
    <span
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-pavement-deep text-night-ink",
        className,
      )}
    >
      {photo && photo !== failedPhoto ? (
        <Image
          src={photo}
          alt=""
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailedPhoto(photo)}
        />
      ) : icon ? (
        <ProductIcon name={icon} stroke={5} className={iconClassName} />
      ) : (
        <Tag className={iconClassName} aria-hidden="true" focusable="false" />
      )}
    </span>
  );
}
