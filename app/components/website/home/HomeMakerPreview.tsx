import type { CSSProperties } from "react";
import { textOnColor } from "@/app/helpers/global/textOnColor";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

type HomeMakerPreviewProps = {
  name: string;
  color: string;
  face: StoreFaceId;
  openingSoon: string;
};

/*
  The studio's preview front: fascia, glass, a shutter 62% down with
  "Opening soon", on a deep kerb. It picks `on` by contrast and derives
  `tint` as 18% of the color in white (DESIGN.md, Studio Band).
*/
export default function HomeMakerPreview({ name, color, face, openingSoon }: HomeMakerPreviewProps) {
  const theme = {
    "--store-c": color,
    "--store-on": textOnColor(color),
    "--store-tint": `color-mix(in oklab, ${color} 18%, white)`,
  } as CSSProperties;

  return (
    <div aria-hidden="true" style={theme} className="flex h-[280px] w-full flex-col max-lg:w-[230px]">
      <div className="flex h-[60px] flex-none items-center justify-center overflow-hidden rounded-t-lg bg-store px-3 text-store-on">
        <span dir="auto" className="block truncate" style={storeNameStyle(face, "fascia")}>
          {name}
        </span>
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
