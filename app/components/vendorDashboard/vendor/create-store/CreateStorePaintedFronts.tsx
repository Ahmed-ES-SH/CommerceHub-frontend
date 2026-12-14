import type { PaintedFront } from "@/app/helpers/dashboard/createStorePageData";
import { storeNameStyle } from "@/app/lib/global/storeFaces";

type CreateStorePaintedFrontsProps = {
  fronts: PaintedFront[];
};

/*
  The small painted fronts on the awning. They are decoration: the shops
  around the street, in their own colors and their own faces.
*/
export default function CreateStorePaintedFronts({ fronts }: CreateStorePaintedFrontsProps) {
  return (
    <div className="flex shrink-0 items-end gap-3" aria-hidden="true">
      {fronts.map((front) => (
        <div
          key={front.name}
          className="w-24 overflow-hidden rounded-t-lg border border-canvas-white/20"
        >
          <div
            className="flex h-7 items-center justify-center px-2"
            style={{ backgroundColor: front.color, color: front.onColor }}
          >
            <bdi className="truncate" style={storeNameStyle(front.face, "productTag")}>
              {front.name}
            </bdi>
          </div>
          <div
            className="h-14 border-x-4"
            style={{ backgroundColor: front.tintColor, borderColor: front.color }}
          />
          <div className="h-2 bg-night-ink" />
        </div>
      ))}
    </div>
  );
}
