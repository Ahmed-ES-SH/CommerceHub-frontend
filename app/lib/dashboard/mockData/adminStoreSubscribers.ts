import { copperKettleSubscribers } from "@/app/lib/dashboard/mockData/copperKettleSubscribers";

/** Invented newsletter subscriber counts by store slug; a store that never opened has none. */
export const adminStoreSubscriberCounts: Readonly<Record<string, number>> = {
  "northwind-knits": 86,
  "salt-lane-tea": 54,
  "copper-kettle": copperKettleSubscribers.length,
  "paper-and-pine": 41,
  "byte-bazaar": 73,
  "moss-and-mortar": 37,
  "rusty-spoke": 19,
  "petal-and-pumice": 22,
  "bolt-and-button": 11,
};
