import type { CSSProperties } from "react";
import { storeColors } from "@/app/helpers/global/storeColors";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";

type StoreFrontPreviewProps = {
  /** The store name as it is typed. */
  name: string;
  /** The chosen color, as the hex the store would use. */
  color: string;
  /** The chosen typeface. */
  face: StoreFaceId;
  /** The words on the closed shutter. */
  openingSoon: string;
  /** The size of the preview: the studio band and the register card differ. */
  className?: string;
};

/*
  The front a store would have: the fascia with the name in its own typeface,
  the glass with the shutter still down, on the studio kerb. The four store
  colors come from the shared helper, so every preview and the storefront
  that opens later agree.
*/
export default function StoreFrontPreview({
  name,
  color,
  face,
  openingSoon,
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
        <bdi className="block truncate" style={storeNameStyle(face, "fascia")}>
          {name}
        </bdi>
      </div>
      <div className="relative flex-1 overflow-hidden border-x-10 border-store bg-store-tint">
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
        <div className="shutter-slats absolute inset-x-0 top-0 z-3 grid h-[62%] place-items-center overflow-hidden">
          <span className="rounded-md bg-night-ink px-3 py-[7px] text-[0.86rem] leading-[1.25] font-bold text-canvas-white">
            {openingSoon}
          </span>
          <span className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
        </div>
      </div>
      <div className="kerb -mx-2 h-2.5 bg-kerb-deep" />
    </div>
  );
}
