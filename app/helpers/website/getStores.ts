import { paginate } from "@/app/helpers/website/catalogIndex";
import { mockCatalogStores } from "@/app/lib/global/mockData";
import type { Paginated, StoreCard } from "@/app/lib/global/catalogTypes";

/** GET /stores: every approved store, in street order. */
export async function getStores(page = 1): Promise<Paginated<StoreCard>> {
  return paginate(mockCatalogStores, page);
}
