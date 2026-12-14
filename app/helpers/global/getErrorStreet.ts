import { mockStores, type MockStore } from "@/app/lib/global/mockData/stores";

/**
 * The shops on the street of the error pages. They are the sample shops, in
 * their fixed order, so the error page never depends on data that might be
 * what failed.
 *
 * Only the shops' own file is imported: the sample products would travel to
 * the browser with the error page, and the street of the error pages never
 * shows a product.
 *
 * SWAP POINT for the BFF (research R3): the general error page must still
 * stand up when the API is down, so it keeps its own street. When the error
 * page may read the API, call the same GET /home the home page uses.
 */
export function getErrorStreet(): MockStore[] {
  // A store that cannot sell does not stand on the street.
  return mockStores.filter((store) => store.status === "active");
}
