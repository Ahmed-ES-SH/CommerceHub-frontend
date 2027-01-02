import { headers } from "next/headers";
import { clientIp } from "@/app/helpers/global/clientIp";
import { mapTheme, toProductCard } from "@/app/helpers/website/catalogMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { apiSearchResultsSchema } from "@/app/lib/website/searchSchemas";
import type { Paginated, ProductCard, StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { SearchSort } from "@/app/lib/website/searchSort";

/** A store's web address as Laravel takes it in `store`; it refuses any other spelling. */
const STORE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type SearchRequest = {
  /** Trimmed, and of a length the API takes. */
  term: string;
  /** `?store=` as the address has it, or "" without one. */
  store: string;
  sort?: SearchSort;
  page: number;
};

/** A store with a match, and how many of its products match. */
export type MatchingStore = StoreRef & { matches: number };

type SearchAnswer =
  | {
      kind: "ok";
      products: ProductCard[];
      /** Counts the filtered list. */
      meta: Paginated<ProductCard>["meta"];
      /** Every match, whatever the store filter. */
      allTotal: number;
      openStores: number;
      /** Every store with a match, most matches first. */
      stores: MatchingStore[];
    }
  | { kind: "tooShort" }
  | { kind: "tooMany" }
  | { kind: "failed" };

async function askLaravel(request: SearchRequest, locale: Locale): Promise<SearchAnswer> {
  const params = new URLSearchParams({ q: request.term, page: String(request.page) });
  if (request.store) params.set("store", request.store);
  if (request.sort) params.set("sort", request.sort);
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/search?${params.toString()}`,
      locale,
      clientIp: clientIp(await headers()),
    },
    apiSearchResultsSchema,
  );
  if (answer.kind === "ok") {
    const { all_total, open_stores, stores, ...meta } = answer.data.meta;
    return {
      kind: "ok",
      products: answer.data.data.map(toProductCard),
      meta,
      allTotal: all_total,
      openStores: open_stores,
      stores: stores.map((store) => ({ ...store, theme: mapTheme(store.theme) })),
    };
  }
  if (answer.kind === "refused" && answer.status === 429) return { kind: "tooMany" };
  // Laravel also trims invisible marks that JavaScript keeps, so a term can be too short only there.
  if (answer.kind === "refused" && answer.status === 422) return { kind: "tooShort" };
  return { kind: "failed" };
}

/**
 * The results page's GET /api/search. It is never cached, and it counts against the visitor's own
 * rate limit. A store without a match gives every store's matches, and a page past the end gives the
 * last one; only those two cases ask Laravel a second time.
 */
export async function searchCatalog(request: SearchRequest, locale: Locale): Promise<SearchAnswer> {
  // Laravel refuses a badly written address, and a page too big to be a whole number.
  const store = STORE_SLUG.test(request.store) ? request.store : "";
  const page = Number.isSafeInteger(request.page) ? request.page : 1;
  const firstAnswer = await askLaravel({ ...request, store, page }, locale);
  if (firstAnswer.kind !== "ok" || firstAnswer.allTotal === 0) return firstAnswer;

  const { meta, allTotal, stores } = firstAnswer;
  const keptStore = stores.some(({ slug }) => slug === store) ? store : "";
  const lastPage = keptStore ? meta.last_page : Math.ceil(allTotal / meta.per_page);
  const shownPage = Math.min(page, lastPage);
  if (keptStore === store && shownPage === page) return firstAnswer;
  return askLaravel({ ...request, store: keptStore, page: shownPage }, locale);
}
