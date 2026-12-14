import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { AdminPayoutsAnswer } from "@/app/helpers/dashboard/getAdminPayouts";
import type { AdminPayoutRow } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The Store filter takes the focus when "Show all stores" goes away with its message. */
export const PAYOUTS_FILTER_ID = "admin-payouts-filter";

/** The address of a Store filter and page. A new filter is page 1. */
export function payoutsHref(locale: Locale, store: string | null, scenario: string, page?: number): string {
  return withScenario(routes.admin.payouts(locale, { store: store ?? undefined, page }), scenario);
}

/**
  One page of payouts with the ones recorded since the page was loaded on
  top. They make the first page longer and move the numbers of the next
  ones, so no payout is missing or shown twice.
*/
export function payoutsOnPage(answer: AdminPayoutsAnswer, recorded: AdminPayoutRow[]) {
  const { data, meta, filter_store: filterStore } = answer;
  const added = recorded.filter((payout) => !filterStore || payout.store.id === filterStore.id);
  const isFirstPage = meta.current_page === 1;
  const rows = isFirstPage ? [...added, ...data] : data;
  const from = isFirstPage ? 1 : (meta.current_page - 1) * meta.per_page + added.length + 1;
  return { rows, from, to: from + rows.length - 1, total: meta.total + added.length };
}
