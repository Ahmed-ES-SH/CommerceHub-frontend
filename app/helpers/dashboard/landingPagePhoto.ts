import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  Which photo a section shows in the preview: a Hero without its own photo
  falls back to the store's own photo (StoreHeroSection), while Text and
  image has no fallback. The list row and the photo field both use this, so
  they agree with what shoppers see.
*/

/** The photo key a section's props hold, if its type has one. */
export function sectionImageKey(section: DraftSection): string | null {
  if (section.type !== "hero" && section.type !== "text_image") return null;
  return section.props.image_key ?? null;
}

export function shownPhoto(
  type: StoreSectionType,
  imageKey: string | null,
  photos: ImageResource[],
  heroPhoto: ImageResource | null,
): ImageResource | null {
  if (type !== "hero" && type !== "text_image") return null;
  const picked = imageKey === null ? undefined : photos.find((photo) => photo.id === imageKey);
  if (picked) return picked;
  return type === "hero" ? heroPhoto : null;
}
