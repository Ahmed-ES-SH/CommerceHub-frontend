import BagShape from "@/app/components/global/BagShape";
import { storeColors } from "@/app/helpers/global/storeColors";
import type { BagHandle } from "@/app/lib/global/catalogTypes";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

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
  return (
    <div aria-hidden="true" className="relative mx-auto h-[150px] w-[132px]">
      <BagShape handle={handle} width={132} height={150} />
      <bdi
        className="absolute inset-x-0 bottom-8 z-2 px-3 text-center leading-tight"
        style={{ color: storeColors(color).on_color, ...storeNameStyle(face, "bag") }}
      >
        {name}
      </bdi>
    </div>
  );
}
