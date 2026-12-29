import "server-only";
import type { SellerStoreFailure } from "@/app/helpers/dashboard/getSellerStore";
import { getSellerStorePage } from "@/app/helpers/dashboard/getSellerStorePage";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { searchText } from "@/app/helpers/global/searchText";
import { toDraftSections } from "@/app/helpers/global/storePageMappers";
import type { PublishedNewsletter, VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import {
  apiVendorSubscriberListSchema,
  type ApiVendorSubscriberList,
} from "@/app/lib/dashboard/vendorSubscriberSchemas";
import type { StoreCard, StoreStatus } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The people who are subscribed now (build notes 21): one page of the list, and
  from the seller's store its card, its status and the Newsletter section of the
  published page. A list that can't be read is never shown as empty. The reads
  need the seller, so they belong inside <Suspense>.
*/

/** The longest search the API takes. */
const SEARCH_MAX_LENGTH = 100;

export type VendorSubscribersQuery = { q?: string; page?: number };

export type VendorSubscribersResult =
  | {
      kind: "ok";
      list: VendorSubscriberList;
      store: StoreCard;
      status: StoreStatus;
      /** Null when the published page has no Newsletter section, or there is no published page. */
      newsletter: PublishedNewsletter | null;
    }
  | SellerStoreFailure;

function listQuery({ q, page = 1 }: VendorSubscribersQuery): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(LIST_PER_PAGE) });
  const search = searchText(q, SEARCH_MAX_LENGTH);
  if (search) query.set("q", search);
  return query;
}

function toSubscriberList({ data, meta }: ApiVendorSubscriberList): VendorSubscriberList {
  const { total_all, latest_at, hides_people, ...page } = meta;
  return {
    data: data.map((subscriber) => ({ ...subscriber, id: String(subscriber.id) })),
    meta: page,
    total: total_all,
    latest_at,
    hides_people,
  };
}

/** The first Newsletter section of the page shoppers see, not of the draft. */
function publishedNewsletter(sections: unknown[]): PublishedNewsletter | null {
  const found = toDraftSections(sections).find((section) => section.type === "newsletter_cta");
  return found ? { id: found.id, props: found.props } : null;
}

/** GET /vendor/newsletter-subscribers with the store's page. A page past the end shows the last one. */
export async function getVendorSubscribers(
  query: VendorSubscribersQuery,
  locale: Locale,
): Promise<VendorSubscribersResult> {
  const [list, read] = await Promise.all([
    readPrivatePage("/api/vendor/newsletter-subscribers", listQuery(query), apiVendorSubscriberListSchema),
    getSellerStorePage(locale),
  ]);
  // The store's read says whether the person is signed out or has no store.
  if (read.kind !== "ok") return read;
  if (!list) {
    console.error("[subscribers] the list could not be read");
    return { kind: "unavailable" };
  }

  return {
    kind: "ok",
    list: toSubscriberList(list),
    store: read.card,
    status: read.store.status,
    newsletter: publishedNewsletter(read.saved.published_sections),
  };
}
