import type { StoreCard, StoreHeroImage } from "@/app/lib/global/catalogTypes";

/**
  The store's own photo, which a Hero without a picked one shows. A real store
  has none, only a stand-in stock photo, and that is never shown in a Hero.
*/
export function ownHeroPhoto({ hero_image }: Pick<StoreCard, "hero_image">): StoreHeroImage | null {
  return hero_image.is_stand_in ? null : hero_image;
}
