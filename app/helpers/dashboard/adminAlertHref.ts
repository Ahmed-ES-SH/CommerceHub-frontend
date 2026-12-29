import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderAlertType } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

type Filters = {
  state?: AdminAlertRow["state"];
  type?: OrderAlertType | null;
  /** A store's web address. */
  store?: string | null;
  page?: number;
};

/** The address of a state, a filter or a page of the alert list. The open state is the default. */
export function alertsHref(locale: Locale, { state, type, store, page }: Filters): string {
  return routes.admin.alerts(locale, {
    state: state === "resolved" ? "resolved" : undefined,
    type: type ?? undefined,
    store: store ?? undefined,
    page,
  });
}
