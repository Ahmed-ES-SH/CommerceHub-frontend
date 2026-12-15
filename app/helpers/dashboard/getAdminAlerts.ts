import { adminReadScenario, adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminAlerts } from "@/app/lib/dashboard/mockData/adminAlerts";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminAlert, AdminScenario } from "@/app/lib/dashboard/adminTypes";
import { demoSafeResolution } from "@/app/helpers/dashboard/adminAlertDemo";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";

export type AdminAlertFilters = AdminAddress & { state?: string; page?: string | string[] };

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

function alertCounts(alerts: AdminAlert[]) {
  const openAlerts = alerts.filter((alert) => alert.state === "open");
  return {
    open: openAlerts.length,
    resolved: alerts.filter((alert) => alert.state === "resolved").length,
    byType: {
      refund_failed: openAlerts.filter((alert) => alert.type === "refund_failed").length,
      auto_refund_order_not_payable: openAlerts.filter((alert) => alert.type === "auto_refund_order_not_payable").length,
      auto_refund_amount_mismatch: openAlerts.filter((alert) => alert.type === "auto_refund_amount_mismatch").length,
      webhook_processing_failed: openAlerts.filter((alert) => alert.type === "webhook_processing_failed").length,
    },
  };
}

export async function getAdminAlerts(filters: AdminAlertFilters) {
  // SWAP POINT: GET /admin/alerts?state&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters, "alerts-failed");
  const requestedState = filters.state === "open" || filters.state === "resolved" ? filters.state : null;
  const alerts = alertsForScenario(scenario);
  const safeAlerts = (scenario === "demo" ? alerts.map(demoSafeAlert) : alerts).map(withoutEmail);
  const counts = alertCounts(safeAlerts);
  const mostUrgent = safeAlerts
    .filter((alert) => alert.state === "open" && alert.type === "refund_failed")
    .sort((first, second) => first.created_at.localeCompare(second.created_at))[0] ?? null;
  const filteredAlerts = requestedState ? safeAlerts.filter((alert) => alert.state === requestedState) : safeAlerts;
  const sortedAlerts = requestedState === "resolved"
    ? [...filteredAlerts].sort((first, second) => (second.resolved_at ?? "").localeCompare(first.resolved_at ?? ""))
    : filteredAlerts;
  return {
    ...pageOf(sortedAlerts, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.alerts),
    mostUrgent,
    counts: { open: counts.open, resolved: counts.resolved },
    typeCounts: counts.byType,
  };
}
