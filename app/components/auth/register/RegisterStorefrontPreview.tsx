import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

type RegisterStorefrontPreviewProps = {
  /** The store name as it is typed. */
  name: string;
  /** The chosen color, as the hex the store would use. */
  color: string;
  /** The chosen typeface. */
  face: StoreFaceId;
  /** The words on the closed shutter. */
  openingSoon: string;
};

/*
  The vendor's front as it will look: the shared store front at the size of
  the register card, so the preview and the storefront that opens later
  agree.
*/
export default function RegisterStorefrontPreview({
  name,
  color,
  face,
  openingSoon,
}: RegisterStorefrontPreviewProps) {
  return (
    <StoreFrontPreview
      name={name}
      color={color}
      face={face}
      openingSoon={openingSoon}
      className="h-[260px] w-full max-w-[300px]"
    />
  );
}
