import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import type { AdminStoreRecord, AdminStoreRow } from "@/app/lib/dashboard/adminTypes";

/** The list keeps only what it shows, so no email or history actor reaches a client module. */
export function storeRow(record: AdminStoreRecord): AdminStoreRow {
  const newest = [...record.status_history].sort((first, second) => second.at.localeCompare(first.at))[0];
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    initials: record.initials,
    status: record.status,
    description: record.description,
    theme: record.theme,
    last_submitted_at: record.last_submitted_at,
    owner_name: record.owner.name,
    sent_again: record.status_history.some(
      (entry) => entry.action === "rejected" || entry.action === "resubmitted",
    ),
    last_change: newest ? { action: newest.action, at: newest.at } : null,
  };
}

/** An address with the development state switch (?mock=) kept, so a click does not lose the sample state. */
export function withScenario(path: string, scenario: string): string {
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/** The address of a filter, search or page. A new filter or search is page 1. */
export function storesHref(
  locale: Locale,
  filters: { status?: StoreStatus | null; q?: string; page?: number },
  scenario: string,
): string {
  const path = routes.admin.stores(locale, {
    status: filters.status ?? undefined,
    q: filters.q,
    page: filters.page,
  });
  return withScenario(path, scenario);
}
