import type { SessionStore } from "@/app/lib/global/mockSession";

/* The common.account copy that says why a store is not open. */
const statusKeys = {
  pending: "storeWaiting",
  rejected: "storeRejected",
  suspended: "storeSuspended",
} as const;

type StoreStatusKey = (typeof statusKeys)[keyof typeof statusKeys];

export function storeStatusKey(status: SessionStore["status"]): StoreStatusKey | null {
  return status === "active" ? null : statusKeys[status];
}
