import {
  copperKettleRejectionReason,
  copperKettleSuspensionReason,
} from "@/app/lib/dashboard/mockData/copperKettleStore";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  The sample states of the seller dashboard (research R6, the ?mock= switch).
  One place says what a store holds in each state, so the helpers, the
  ledger and the products cannot disagree (build notes 04 and 09).
*/

export type VendorState = {
  /** Where the store stands. */
  status: StoreStatus;
  /** Why the store is closed, in the words the admin wrote. */
  reason: string | null;
  /** A store that cannot sell has no orders and no sales. */
  has_orders: boolean;
  /** A waiting store may have added products; a brand new or a rejected one has none. */
  has_products: boolean;
};

/** Where the store stands in each sample state. */
function statusOfScenario(scenario: string): StoreStatus {
  switch (scenario) {
    case "pending":
    case "new":
      return "pending";
    case "rejected":
      return "rejected";
    case "suspended":
      return "suspended";
    default:
      return "active";
  }
}

/** The reason the admin gave for closing the store, if it is closed. */
function reasonOfStatus(status: StoreStatus): string | null {
  if (status === "rejected") return copperKettleRejectionReason;
  if (status === "suspended") return copperKettleSuspensionReason;
  return null;
}

/*
  What the store holds in each state. A store that cannot sell has no orders
  and no sales, so a waiting or a rejected store reads like a new one
  (build notes 09).
*/
export function vendorState(scenario: string): VendorState {
  const status = statusOfScenario(scenario);
  return {
    status,
    reason: reasonOfStatus(status),
    has_orders: status === "active" || status === "suspended",
    // A brand new store was created a moment ago and a rejected one was
    // turned down before it held anything; a waiting store may add products
    // while the review runs (build notes 04: "You can add products now").
    has_products: scenario !== "new" && status !== "rejected",
  };
}
