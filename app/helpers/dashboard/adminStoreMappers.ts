import { cardImageUrl, mapTheme, storeLogoUrl } from "@/app/helpers/website/catalogMappers";
import type {
  ApiAdminStore,
  ApiAdminStoreDetails,
  ApiAdminStoreHistoryEntry,
  ApiAdminWindowPhoto,
} from "@/app/lib/dashboard/adminStoreSchemas";
import type { AdminStoreDetails, AdminStoreHistory, AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  How the admin API's stores map onto adminTypes.ts. Ids are integers in
  Laravel and strings here. Laravel keeps no store photo or category, and the
  admin judges what the seller sent, so no stand-in fills their place.
*/

/** The contract's table of `from` and `to` (admin.md, AdminStore). */
function changeAction(
  from: ApiAdminStoreHistoryEntry["from"],
  to: ApiAdminStoreHistoryEntry["to"],
): AdminStoreHistory["action"] {
  if (to === "pending") return from === "rejected" ? "resubmitted" : "submitted";
  if (to === "active") return from === "suspended" ? "reactivated" : "approved";
  return to;
}

/** What the list and the details page both show of a store. */
function storeSummary(record: ApiAdminStore | ApiAdminStoreDetails) {
  const logoUrl = storeLogoUrl(record.logo);
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    initials: record.initials,
    status: record.status,
    description: record.description ?? "",
    theme: mapTheme(record.theme),
    logo: logoUrl ? { urls: logoUrl } : null,
  };
}

export function toAdminStoreRow(record: ApiAdminStore): AdminStoreRow {
  const change = record.last_change;
  return {
    ...storeSummary(record),
    owner_name: record.owner_name,
    last_submitted_at: record.submitted_at,
    sent_again: record.sent_again,
    last_change: change && { action: changeAction(change.from, change.to), at: change.at },
  };
}

function toHistoryEntry(entry: ApiAdminStoreHistoryEntry): AdminStoreHistory {
  return {
    id: String(entry.id),
    action: changeAction(entry.from, entry.to),
    actor: entry.actor,
    at: entry.at,
    reason: entry.reason,
  };
}

function toWindowPhoto(photo: ApiAdminWindowPhoto): ImageResource {
  return {
    id: photo.key,
    url: cardImageUrl(photo.urls),
    alt_text: photo.alt_text ?? "",
    width: photo.width,
    height: photo.height,
    sort_order: photo.sort_order,
  };
}

export function toAdminStoreDetails(record: ApiAdminStoreDetails): AdminStoreDetails {
  return {
    ...storeSummary(record),
    owner: { ...record.owner, id: String(record.owner.id) },
    ever_approved: record.ever_approved,
    product_count: record.counts.products,
    order_count: record.counts.orders,
    subscriber_count: record.counts.subscribers,
    status_history: record.history.map(toHistoryEntry),
    balance: record.balance,
    window_photos: record.window_photos.map(toWindowPhoto),
    updated_at: record.updated_at,
  };
}
