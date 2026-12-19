import type { AdminStorePicture } from "@/app/lib/dashboard/adminTypes";

/** Picks the fields a store's picture needs from a full store record. */
export function adminStorePicture({ theme, hero_image, logo, category }: AdminStorePicture): AdminStorePicture {
  return { theme, hero_image, logo, category };
}
