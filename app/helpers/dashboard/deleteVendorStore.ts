import { askOwnStore, removeStore } from "@/app/helpers/dashboard/storeRequests";
import { keepToastForNextPage } from "@/app/lib/global/toastAfterLoad";
import { skipLeaveWarning } from "@/app/helpers/global/skipLeaveWarning";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { announceSessionChange } from "@/app/lib/global/sessionStore";
import { clearStoreDraft } from "@/app/lib/global/storeDraftStore";

/*
  Deleting the seller's store from Store settings. The server decides whether
  it may. A request without a usable answer may still have gone through, so
  the page never calls the store deleted or kept before it knows.
*/

type DeleteOutcome =
  | "deleted"
  | "hasHistory"
  | "demo"
  | "notWritable"
  /** The page is older than the store: that one was deleted and another opened. */
  | "stale"
  | "notDeleted"
  /** Nobody could say whether it went. */
  | "unknown";

/* The store is gone when the person has none, or has one at another address. */
async function lookForStore(slug: string, locale: Locale): Promise<DeleteOutcome> {
  const own = await askOwnStore(locale);
  if (own.kind === "noAnswer") return "unknown";
  return own.store?.slug === slug ? "notDeleted" : "deleted";
}

export async function deleteVendorStore(slug: string, locale: Locale): Promise<DeleteOutcome> {
  const answer = await removeStore(slug, locale);
  if (answer.kind === "ok") return "deleted";
  if (answer.kind === "failed") {
    // "Too many requests" was never worked on.
    return answer.failure.kind === "tooMany" ? "notDeleted" : lookForStore(slug, locale);
  }
  if (answer.code === "STORE_HAS_HISTORY") return "hasHistory";
  if (answer.code === "DEMO_RESTRICTED") return "demo";
  if (answer.code === "STORE_NOT_WRITABLE") return "notWritable";
  // The store on this page has another address by now.
  if (answer.status === 422 && answer.fields.includes("slug")) return "stale";
  // A plain 403: no store any more, as far as this route can say.
  return answer.code === "FORBIDDEN" ? lookForStore(slug, locale) : "notDeleted";
}

/*
  Opens an empty Create store once the store is known to be gone. It loads a
  new document and replaces this page's history entry, because the router
  keeps visited pages in memory and they show the store. `message` is said on
  the page that opens.
*/
export function leaveForCreateStore(locale: Locale, message?: string) {
  clearStoreDraft();
  announceSessionChange();
  if (message) keepToastForNextPage(message);
  skipLeaveWarning();
  // The browser may keep this document for its Back button: it loads again if so.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.location.reload();
  });
  window.location.replace(routes.vendor.createStore(locale));
}
