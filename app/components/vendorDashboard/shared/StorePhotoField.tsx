"use client";

import { Image as PhotoIcon } from "lucide-react";
import Image from "next/image";
import StoreImageField, { type StoreImageFieldProps } from "@/app/components/vendorDashboard/shared/StoreImageField";
import StoreUploadProgress from "@/app/components/vendorDashboard/shared/StoreUploadProgress";
import { sizedPhotoUrl } from "@/app/helpers/global/sizedPhotoUrl";

/** The widest the frame gets, in CSS pixels (max-w-80). */
const FRAME_WIDTH = 320;

type StorePhotoFieldProps = Omit<StoreImageFieldProps, "preview"> & {
  /** The photo to show, or null when the store has none. */
  url: string | null;
  alt: string;
  /** Said by the bar over the photo, only while it is being saved. */
  uploadingLabel?: string | null;
};

/*
  The store's photo, on Create store and Store settings: the picture on its
  card and in the street directory. The frame is as wide as a card's photo
  and cuts it the same way. Without one it is the store's empty window: its
  own glass, waiting. Needs the store layer on an ancestor.
*/
export default function StorePhotoField({ url, alt, uploadingLabel, ...field }: StorePhotoFieldProps) {
  return (
    <StoreImageField
      {...field}
      preview={
        <div className="relative grid aspect-video max-w-80 flex-1 basis-52 place-items-center overflow-hidden rounded-[14px] bg-store-tint text-store-tx">
          {url ? (
            <Image
              src={sizedPhotoUrl(url, FRAME_WIDTH)}
              alt={alt}
              fill
              unoptimized
              sizes={`${FRAME_WIDTH}px`}
              className="object-cover"
            />
          ) : (
            <>
              <PhotoIcon className="size-9" strokeWidth={1.5} aria-hidden="true" focusable="false" />
              <span aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0" />
            </>
          )}
          {uploadingLabel && <StoreUploadProgress label={uploadingLabel} />}
        </div>
      }
    />
  );
}
