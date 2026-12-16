import type { CSSProperties } from "react";
import Image from "next/image";
import { sizedPhotoUrl } from "@/app/helpers/global/sizedPhotoUrl";
import { storeColors } from "@/app/helpers/global/storeColors";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";

/** The photo behind the glass, in CSS pixels; wide enough for the largest preview. */
const PHOTO_SIZE = 480;

type StoreFrontPreviewProps = {
  /** The store name as it is typed. */
  name: string;
  /** The chosen color, as the hex the store would use. */
  color: string;
  /** The chosen typeface. */
  face: StoreFaceId;
  /** The words on the closed shutter. Left out, the store is open and the shutter is up. */
  openingSoon?: string;
  /** The store's photo, behind the glass. */
  photoUrl?: string | null;
  /** The size of the preview: the studio band and the register card differ. */
  className?: string;
};

/*
  The front a store would have: the fascia with the name in its own typeface,
  the glass with the shutter still down, on the studio kerb. A store with a
  photo shows it behind the glass, with the shutter rolled up further so the
  photo can be seen. The four store colors come from the shared helper, so
  every preview and the storefront that opens later agree.
*/
export default function StoreFrontPreview({
  name,
  color,
  face,
  openingSoon,
  photoUrl,
  className,
}: StoreFrontPreviewProps) {
  const colors = storeColors(color);
  const theme = {
    "--store-c": colors.primary_color,
    "--store-on": colors.on_color,
    "--store-tx": colors.text_color,
    "--store-tint": colors.tint_color,
  } as CSSProperties;

  return (
    <div aria-hidden="true" style={theme} className={cn("flex flex-col", className)}>
      <div className="flex h-[60px] flex-none items-center justify-center overflow-hidden rounded-t-lg bg-store px-3 text-store-on">
        {/* The padding keeps the dots under Arabic letters, which truncate would cut. */}
        <bdi className="block truncate py-2" style={storeNameStyle(face, "fascia")}>
          {name}
        </bdi>
      </div>
      <div className="relative flex-1 overflow-hidden border-x-10 border-store bg-store-tint">
        {photoUrl && (
          <Image
            src={sizedPhotoUrl(photoUrl, PHOTO_SIZE)}
            alt=""
            fill
            unoptimized
            sizes={`${PHOTO_SIZE}px`}
            className="object-cover"
          />
        )}
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
        {openingSoon && (
          <div
            className={cn(
              "shutter-slats absolute inset-x-0 top-0 z-3 grid place-items-center overflow-hidden",
              photoUrl ? "h-[36%] min-h-12" : "h-[62%]",
            )}
          >
            <span className="rounded-md bg-night-ink px-3 py-[7px] text-[0.86rem] leading-[1.25] font-bold text-canvas-white">
              {openingSoon}
            </span>
            <span className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
          </div>
        )}
      </div>
      <div className="kerb -mx-2 h-2.5 bg-kerb-deep" />
    </div>
  );
}
