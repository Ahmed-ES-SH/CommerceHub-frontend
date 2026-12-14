import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The store of the seller who is signed in.

  SWAP POINT: the sample states stand in for the API's store endpoint. The
  API sends the reason a store was closed as free text, and so does the
  sample, so the banner shows the words the admin wrote.
*/

type VendorStoreParams = Record<string, string | string[] | undefined> | URLSearchParams;

/**
  The store the signed-in seller runs. A layout reads it without an address,
  so it gets the open store; a page reads it with the address of the page.
*/
export function getVendorStore(searchParams?: VendorStoreParams): VendorStore {
  const state = vendorState(getMockScenario(searchParams ?? new URLSearchParams()));
  const card = vendorStoreCard();
  return {
    id: card.id,
    name: card.name,
    slug: card.slug,
    status: state.status,
    reason: state.reason,
  };
}
