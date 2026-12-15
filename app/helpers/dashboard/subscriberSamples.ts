import { hiddenPerson } from "@/app/helpers/dashboard/hidePeople";
import {
  copperKettleSubscribers,
  realSubscribers,
} from "@/app/lib/dashboard/mockData/copperKettleSubscribers";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";

/*
  The sample subscribers of each "?mock=" state, shared by the list and the
  file so the two agree. The names are explained in getVendorSubscribers.ts.
  This file goes when those helpers call the API.
*/

const EMPTY_SCENARIOS = ["empty", "empty-no-section"];

export function hidesPeople(scenario: string): boolean {
  return scenario === "real-people";
}

/** Newest first. The API masks real people before it answers a demo account. */
export function subscribersOfScenario(scenario: string): Subscriber[] {
  // Nobody can sign up at a store that never opened (vendorStates.ts).
  if (EMPTY_SCENARIOS.includes(scenario) || !vendorState(scenario).has_orders) return [];
  if (scenario === "one") return copperKettleSubscribers.slice(0, 1);
  if (!hidesPeople(scenario)) return copperKettleSubscribers;
  const masked = realSubscribers.map((person) => ({ ...person, email: hiddenPerson.email }));
  return [...masked, ...copperKettleSubscribers];
}
