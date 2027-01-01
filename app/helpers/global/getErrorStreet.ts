import { sampleStreetStores } from "@/app/lib/global/sampleStoreLooks";
import type { ClosedFrontShop } from "@/app/lib/global/streetFront";

/**
 * The shops on the street of the error pages. They are the sample shops, in
 * their fixed order, so the error page never depends on data that might be
 * what failed.
 */
export function getErrorStreet(): ClosedFrontShop[] {
  return sampleStreetStores;
}
