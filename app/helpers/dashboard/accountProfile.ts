import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Me, SessionStore } from "@/app/lib/global/me";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import type { Session } from "@/app/lib/global/sessionStore";

const STORE_STATES: Record<string, StoreStatus> = {
  "with-store": "active",
  waiting: "pending",
  pending: "pending",
  rejected: "rejected",
  suspended: "suspended",
};

function storeFor(
  scenario: string,
  own: SessionStore | null,
  sample: SessionStore,
): SessionStore | null {
  if (scenario === "no-store") return null;
  const status = Object.hasOwn(STORE_STATES, scenario) ? STORE_STATES[scenario] : null;
  return status ? { ...sample, status } : own;
}

/*
  Who the page is about, or null until the browser knows the person (the
  server has let them in already). A review state (`?mock=`) changes the store
  and the demo rules of that person.
*/
export function accountProfileFor(
  session: Session,
  scenario: string,
  data: AccountPageData,
): Me | null {
  if (session.status !== "signedIn") return null;
  if (scenario === "normal") return session.me;
  return {
    ...session.me,
    is_demo: scenario === "demo",
    store: storeFor(scenario, session.me.store, data.sampleStore),
  };
}
