import "server-only";
import { toAdminFeaturedLists } from "@/app/helpers/dashboard/adminFeaturedMappers";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { apiAdminFeaturedListsSchema } from "@/app/lib/dashboard/adminFeaturedSchemas";
import type { AdminFeaturedLists } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The requests and the featured products (contracts/admin.md, Featured lists).
  The read needs an admin, so the page calls requirePlatformAdmin() before
  this. Lists that can't be read throw, so they are never shown as empty.
*/
export async function getAdminFeatured(locale: Locale): Promise<AdminFeaturedLists> {
  const answer = await readPrivateApi("/api/admin/featured", apiAdminFeaturedListsSchema);
  if (answer.kind !== "ok") throw new Error("The admin featured lists did not load.");
  return toAdminFeaturedLists(answer.data, locale);
}
