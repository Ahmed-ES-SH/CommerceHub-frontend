import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiHomeSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { toProductCard, toStoreCard } from "@/app/helpers/website/catalogMappers";
import type { HomeData } from "@/app/lib/global/catalogTypes";

const NOT_LOADED: HomeData = { featured: [], stores: [], windows: {}, street_open: "", failed: true };

/**
 * GET /home: featured products, the stores on the street and their windows.
 * It never throws, because the header and footer read it and stand outside
 * the error page. Without an answer it says `failed`.
 */
export async function getHomeData(): Promise<HomeData> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel({ method: "GET", path: "/api/home" }, apiHomeSchema);
  if (answer.kind !== "ok") {
    cacheCatalogueFailure();
    return NOT_LOADED;
  }
  cacheCatalogue();
  const { featured, stores, windows, street_open } = answer.data.data;
  return {
    featured: featured.map(toProductCard),
    stores: stores.map(toStoreCard),
    windows: Object.fromEntries(
      Object.entries(windows).map(([slug, products]) => [slug, products.map(toProductCard)]),
    ),
    street_open: street_open ?? "",
    failed: false,
  };
}
