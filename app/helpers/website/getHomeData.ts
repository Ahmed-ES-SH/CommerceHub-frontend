import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiHomeSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { toProductCard, toStoreCard } from "@/app/helpers/website/catalogMappers";
import type { HomeData } from "@/app/lib/global/catalogTypes";

const EMPTY_HOME: HomeData = { featured: [], stores: [], windows: {}, street_open: "" };

/** GET /home: featured products, the stores on the street and their windows. */
export async function getHomeData(): Promise<HomeData> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel({ method: "GET", path: "/api/home" }, apiHomeSchema);
  if (answer.kind !== "ok") {
    cacheCatalogueFailure();
    return EMPTY_HOME;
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
  };
}
