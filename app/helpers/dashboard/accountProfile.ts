import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Me, Session, SessionStore } from "@/app/lib/global/mockSession";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

export type AccountProfile =
  | { kind: "loading" }
  | { kind: "signedOut" }
  /** `signedIn` is false when a review state stands in for the person. */
  | { kind: "ready"; me: Me; signedIn: boolean };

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
  Who the page is about. A review state (`?mock=`) shows the sample shopper
  when nobody is signed in, and the demo state turns the demo rules on; the
  normal state needs the session. This is the page's own rule, not access
  control (research R5).
*/
export function accountProfileFor(
  session: Session,
  scenario: string,
  data: AccountPageData,
): AccountProfile {
  if (session.status === "unknown") return { kind: "loading" };
  const signedIn = session.status === "signedIn";
  if (scenario === "normal") {
    return signedIn ? { kind: "ready", me: session.me, signedIn } : { kind: "signedOut" };
  }
  const base = signedIn ? session.me : data.sampleMe;
  return {
    kind: "ready",
    signedIn,
    me: {
      ...base,
      is_demo: scenario === "demo",
      store: storeFor(scenario, base.store, data.sampleStore),
    },
  };
}
