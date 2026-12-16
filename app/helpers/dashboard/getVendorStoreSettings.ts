import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { copperKettleApprovedAt } from "@/app/lib/dashboard/mockData/copperKettleStore";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";

/*
  The store's settings (build notes 8): the details the seller may change and
  the status panel. The name, the description and the colours come from the
  public catalogue, so the shopfront and the dashboard always agree.

  SWAP POINT: GET /vendor/store. Review states of the delete panel:
  "?mock=no-orders" (a store that can be deleted), "?mock=demo" (the shared
  demo store), "?mock=delete-has-orders" and "?mock=delete-demo" (the page
  believes the delete is allowed, the server refuses), "?mock=delete-failed".
  "?mock=failed" and "?mock=loading" are the shared review states.
*/

export type VendorStoreSettingsResult =
  | { ok: true; settings: VendorStoreSettings }
  | { ok: false };

/** The states in which the page believes the store has no orders. */
const WITHOUT_ORDERS = new Set(["no-orders", "delete-has-orders", "delete-demo", "delete-failed"]);

/*
  Whether the store has sold anything. A store that is still waiting for
  review cannot have, so the state's own answer decides, except where a
  review state asks otherwise.
*/
export function storeHasOrders(scenario: string): boolean {
  return WITHOUT_ORDERS.has(scenario) ? false : vendorState(scenario).has_orders;
}

/** GET /vendor/store: the store of the seller, with its status. */
export async function getVendorStoreSettings(scenario: string): Promise<VendorStoreSettingsResult> {
  if (await scenarioFails(scenario)) return { ok: false };

  const card = vendorStoreCard();
  const state = vendorState(scenario);

  return {
    ok: true,
    settings: {
      name: card.name,
      slug: card.slug,
      description: card.description,
      hero_image: card.hero_image,
      logo: card.logo,
      category: card.category,
      theme: { primary_color: card.theme.primary_color, typeface: card.theme.face },
      status: state.status,
      reason: state.reason,
      approved_at: copperKettleApprovedAt,
      product_count: card.product_count,
      has_orders: storeHasOrders(scenario),
      is_demo: scenario === "demo",
    },
  };
}
