import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiSearchSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import { emptyPage, pageNumber } from "@/app/helpers/website/catalogPage";
import { SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";

async function fetchSearchPage(term: string, page: number): Promise<Paginated<ProductCard>> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const params = new URLSearchParams({ q: term, page: String(page) });
  const answer = await callLaravel(
    { method: "GET", path: `/api/search?${params.toString()}` },
    apiSearchSchema,
  );
  if (answer.kind !== "ok") {
    cacheCatalogueFailure();
    return emptyPage();
  }
  cacheCatalogue();
  return {
    data: answer.data.data.map(toProductCard),
    meta: answer.data.meta,
  };
}

/** GET /api/search?q=&page=: products across every sellable store. */
export async function searchCatalog(query: string, page = 1): Promise<Paginated<ProductCard>> {
  const term = query.trim();
  if (term.length < SEARCH_MIN_LENGTH) return emptyPage();
  return fetchSearchPage(term, pageNumber(page));
}
