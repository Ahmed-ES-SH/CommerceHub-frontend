import { paginate } from "@/app/helpers/website/catalogIndex";
import { mockCatalogStores } from "@/app/lib/website/mockData";
import type { Paginated, StoreCard } from "@/app/lib/website/types";

/** GET /stores: every approved store, in street order. */
export async function getStores(page = 1): Promise<Paginated<StoreCard>> {
  return paginate(mockCatalogStores, page);
}
