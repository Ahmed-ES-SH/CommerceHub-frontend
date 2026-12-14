import BagShape from "@/app/components/global/BagShape";
import { storeColors } from "@/app/helpers/global/storeColors";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The paper bag the cart shows for the store (build notes 8), in its color
  with its name on it. Bags never mirror in Arabic. Needs the store layer on
  an ancestor.
*/
export default function VendorSettingsBag({
  name,
  color,
  face,
}: {
  name: string;
  color: string;
  face: StoreFaceId;
}) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[150px] w-[132px]">
      <BagShape handle="tote" width={132} height={150} />
      <bdi
        className="absolute inset-x-0 bottom-8 z-2 px-3 text-center leading-tight"
        style={{ color: storeColors(color).on_color, ...storeNameStyle(face, "bag") }}
      >
        {name}
      </bdi>
    </div>
  );
}
