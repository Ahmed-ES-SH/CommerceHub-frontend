import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

/** The address of a filter or a page, with the development state switch (?mock=) kept. */
export function alertsHref(
  locale: Locale,
  filters: { state?: "open" | "resolved"; type?: string | null; store?: string | null; page?: number },
  scenario: string,
): string {
  const state = filters.state === "resolved" ? "resolved" : undefined;
  return withScenario(
    routes.admin.alerts(
      locale,
      {
        state,
        type: filters.type ?? undefined,
        store: filters.store ?? undefined,
        page: filters.page,
      },
    ),
    scenario,
  );
}

/** An alert's order, with the development state switch (?mock=) kept. */
export function alertOrderHref(locale: Locale, orderNumber: string, scenario: string): string {
  return withScenario(routes.admin.order(locale, orderNumber), scenario);
}
