import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

type HomeMakerPreviewProps = {
  name: string;
  color: string;
  face: StoreFaceId;
  openingSoon: string;
};

/*
  The studio band's preview front: the shared store front at the band's size
  (DESIGN.md, Studio Band).
*/
export default function HomeMakerPreview({ name, color, face, openingSoon }: HomeMakerPreviewProps) {
  return (
    <StoreFrontPreview
      name={name}
      color={color}
      face={face}
      openingSoon={openingSoon}
      className="h-[280px] w-full max-lg:w-[230px]"
    />
  );
}
