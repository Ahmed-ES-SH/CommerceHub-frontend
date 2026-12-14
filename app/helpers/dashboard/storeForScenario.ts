import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The store of a state, for the client parts of the frame: the store the
  server read, with where it stands taken from the state switch in the
  address. The name and the address of the store stay as the server sent them.
*/
export function storeForScenario(store: VendorStore, scenario: string): VendorStore {
  if (scenario === "normal") return store;
  const state = vendorState(scenario);
  return { ...store, status: state.status, reason: state.reason };
}
