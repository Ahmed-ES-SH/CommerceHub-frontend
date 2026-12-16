import BagShape from "@/app/components/global/BagShape";
import { storeColors } from "@/app/helpers/global/storeColors";
import type { BagHandle } from "@/app/lib/global/catalogTypes";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";

const WIDTH = 104;
const HEIGHT = 118;
/** The name is sized for a bag this wide, so it shrinks with the smaller one here. */
const NAME_SCALE = WIDTH / 132;

/** BagShape draws the handle above its own box, so the bag keeps that room for it. */
const HANDLE_ROOM: Record<BagHandle, string> = {
  tote: "pt-10",
  rope: "pt-9",
  twist: "pt-8",
  box: "pt-0",
};

/*
  The paper bag the cart shows for the store (build notes 8 and 19), in its
  color with its name on it. Bags never mirror in Arabic. Needs the store layer on
  an ancestor.
*/
export default function VendorStoreBag({
  name,
  color,
  face,
  handle,
}: {
  name: string;
  color: string;
  face: StoreFaceId;
  handle: BagHandle;
}) {
  const nameStyle = storeNameStyle(face, "bag");

  return (
    <div aria-hidden="true" className={cn("mx-auto w-fit", HANDLE_ROOM[handle])}>
      <div className="relative" style={{ width: WIDTH, height: HEIGHT }}>
        <BagShape handle={handle} width={WIDTH} height={HEIGHT} />
        <bdi
          className="absolute inset-x-0 bottom-6 z-2 px-2.5 text-center wrap-anywhere"
          style={{
            color: storeColors(color).on_color,
            ...nameStyle,
            fontSize: `calc(${nameStyle.fontSize} * ${NAME_SCALE})`,
          }}
        >
          {name}
        </bdi>
      </div>
    </div>
  );
}
