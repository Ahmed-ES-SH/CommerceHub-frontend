import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The sample store behind the dashboard pages that aren't connected yet: Copper
  Kettle, in the state the address asks for (?mock=). The frame shows the
  seller's real store; each of these pages says that its own content is sample
  data.
*/
export function getSampleStore(searchParams: Record<string, string | string[] | undefined>): VendorStore {
  const state = vendorState(getMockScenario(searchParams));
  const card = vendorStoreCard();
  return {
    id: card.id,
    name: card.name,
    slug: card.slug,
    status: state.status,
    reason: state.reason,
  };
}
