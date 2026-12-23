"use client";

import { Tag } from "lucide-react";
import Image from "next/image";
import StoreImageField, { type StoreImageFieldProps } from "@/app/components/vendorDashboard/shared/StoreImageField";
import StoreUploadProgress from "@/app/components/vendorDashboard/shared/StoreUploadProgress";
import { STORE_LOGO_TYPES } from "@/app/lib/dashboard/storeLogo";

type StoreLogoFieldProps = Omit<StoreImageFieldProps, "preview" | "accept"> & {
  /** The logo to show, or null when the store has none. */
  url: string | null;
  alt: string;
  /** Said by the bar over the logo, only while it is being saved. */
  uploadingLabel?: string | null;
};

/*
  The store's logo, on Create store and Store settings (build notes 08): a
  96px slot that shows it whole, never cropped.
*/
export default function StoreLogoField({ url, alt, uploadingLabel, ...field }: StoreLogoFieldProps) {
  return (
    <StoreImageField
      {...field}
      accept={STORE_LOGO_TYPES.join(",")}
      preview={
        <div className="relative grid size-24 flex-none place-items-center overflow-hidden rounded-[14px] border border-kerb-line bg-pavement text-dusk-ink">
          {url ? (
            <Image src={url} alt={alt} fill unoptimized sizes="96px" className="bg-canvas-white object-contain p-2" />
          ) : (
            <Tag className="size-7" strokeWidth={1.5} aria-hidden="true" focusable="false" />
          )}
          {uploadingLabel && <StoreUploadProgress label={uploadingLabel} />}
        </div>
      }
    />
  );
}
