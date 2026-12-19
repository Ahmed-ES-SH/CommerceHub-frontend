import { adminReadScenario, adminPageNumber, addressText } from "@/app/helpers/dashboard/adminIndex";
import { adminAlertNeedsAction } from "@/app/helpers/dashboard/adminAlertNeedsAction";
import { adminAlertTypes } from "@/app/helpers/dashboard/adminAlertTypes";
import type { AdminAlertChosenFilters, AdminAlertStoreOption } from "@/app/helpers/dashboard/adminAlertsView";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminAlert, AdminScenario } from "@/app/lib/dashboard/adminTypes";
import { demoSafeResolution } from "@/app/helpers/dashboard/adminAlertDemo";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";

export type AdminAlertFilters = AdminAddress & {
  state?: string;
  type?: string;
  store?: string;
  page?: string | string[];
};

/** For the demo admin: the resolving admin and the note are hidden, and a real customer's name and email too. */
function demoSafeAlert(alert: AdminAlert): AdminAlert {
  const safe = { ...alert, ...demoSafeResolution(alert) };
  if (!shouldHideAccount(alert.customer.email)) return safe;
  return { ...safe, customer: { ...safe.customer, ...hiddenPerson } };
}

/** The page and its dialog never show the email, so it does not leave the server. */
function withoutEmail(alert: AdminAlert): AdminAlert {
  return { ...alert, customer: { ...alert.customer, email: "" } };
}

function alertsForScenario(scenario: AdminScenario): AdminAlert[] {
  if (scenario === "empty") return [];
  if (scenario === "no-alerts") return adminAlerts.filter((alert) => alert.state !== "open");
  if (scenario === "no-resolved") return adminAlerts.filter((alert) => alert.state !== "resolved");
  if (scenario === "no-failed-refund") {
    return adminAlerts.filter((alert) => alert.state !== "open" || alert.type !== "refund_failed");
  }
  return adminAlerts;
}

function typeCountsFor(alerts: AdminAlert[]): Record<AdminAlert["type"], number> {
  const counts: Record<AdminAlert["type"], number> = {
    refund_failed: 0,
    auto_refund_order_not_payable: 0,
    auto_refund_amount_mismatch: 0,
    webhook_processing_failed: 0,
  };
  for (const alert of alerts) counts[alert.type] += 1;
  return counts;
}

function uniqueStores(alerts: AdminAlert[]): AdminAlertStoreOption[] {
  const byId = new Map<string, AdminAlertStoreOption>();
  for (const alert of alerts) {
    if (!byId.has(alert.store.id)) byId.set(alert.store.id, { id: alert.store.id, name: alert.store.name });
  }
  return [...byId.values()].sort((first, second) => first.name.localeCompare(second.name));
}

export async function getAdminAlerts(filters: AdminAlertFilters) {
  // SWAP POINT: GET /admin/alerts?state&type&store&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters, "alerts-failed");
  const state: "open" | "resolved" = filters.state === "resolved" ? "resolved" : "open";
  const requestedType = adminAlertTypes.find((type) => type === addressText(filters.type)) ?? null;
  const alerts = alertsForScenario(scenario);
  const safeAlerts = (scenario === "demo" ? alerts.map(demoSafeAlert) : alerts).map(withoutEmail);
  const knownStores = uniqueStores(safeAlerts);
  const requestedStore = addressText(filters.store);
  const validStore = requestedStore && knownStores.some((store) => store.id === requestedStore) ? requestedStore : null;

  const openAlerts = safeAlerts.filter((alert) => alert.state === "open");
  const resolvedAlerts = safeAlerts.filter((alert) => alert.state === "resolved");
  const stateAlerts = state === "open" ? openAlerts : resolvedAlerts;
  const typeCounts = typeCountsFor(stateAlerts);
  const stateStores = uniqueStores(stateAlerts);
  const storeOptions =
    validStore && !stateStores.some((store) => store.id === validStore)
      ? [...stateStores, ...knownStores.filter((store) => store.id === validStore)].sort((first, second) =>
          first.name.localeCompare(second.name),
        )
      : stateStores;

  const mostUrgent =
    openAlerts
      .filter((alert) => alert.type === "refund_failed")
      .sort((first, second) => first.created_at.localeCompare(second.created_at))[0] ?? null;

  const filtered = stateAlerts.filter(
    (alert) => (!requestedType || alert.type === requestedType) && (!validStore || alert.store.id === validStore),
  );
  const sorted = [...filtered].sort((first, second) => {
    if (state === "resolved") return (second.resolved_at ?? "").localeCompare(first.resolved_at ?? "");
    const actionOrder = Number(adminAlertNeedsAction(second)) - Number(adminAlertNeedsAction(first));
    return actionOrder !== 0 ? actionOrder : second.created_at.localeCompare(first.created_at);
  });

  const chosen: AdminAlertChosenFilters = { state, type: requestedType, store: validStore };
  return {
    ...pageOf(sorted, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.alerts),
    mostUrgent,
    counts: { open: openAlerts.length, resolved: resolvedAlerts.length },
    typeCounts,
    storeOptions,
    filters: chosen,
  };
}
