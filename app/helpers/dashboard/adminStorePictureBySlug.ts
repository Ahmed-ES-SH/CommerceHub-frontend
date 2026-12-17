import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import type { AdminStorePicture } from "@/app/lib/dashboard/adminTypes";

/*
  Server code only: adminStoreRecords holds the owners' names and emails, so
  this must never reach a client component.
*/
/** An order carries no photo, so its store is looked up by its web address. */
export function adminStorePictureBySlug(slug: string): AdminStorePicture {
  const record = adminStoreRecords.find((store) => store.slug === slug);
  if (!record) throw new Error(`Unknown admin store: ${slug}`);
  return adminStorePicture(record);
}
