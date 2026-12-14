import { demoAccounts, type DemoRole } from "@/app/lib/global/demoAccounts";
import { storeStatuses, type StoreStatus } from "@/app/lib/global/orderTypes";

/*
  Sample session store (built like cartStore.ts) for useSession().

  SWAP POINT (research R5): this client store is NOT access control. Dashboards
  stay open until the L1 auth task adds real httpOnly-cookie checks. Never
  store a password here.
*/

export type SessionStore = {
  id: string;
  slug: string;
  name: string;
  status: StoreStatus;
};

export type Me = {
  name: string;
  email: string;
  is_platform_admin: boolean;
  is_demo: boolean;
  store: SessionStore | null;
};

export type Session =
  | { status: "unknown" }
  | { status: "signedOut" }
  | { status: "signedIn"; me: Me };

const STORAGE_KEY = "commercehub.session.v1";
const UNKNOWN_SESSION: Session = Object.freeze({ status: "unknown" });
const SIGNED_OUT_SESSION: Session = Object.freeze({ status: "signedOut" });

function demoEmail(role: DemoRole): string {
  const account = demoAccounts.find((candidate) => candidate.role === role);
  if (!account) throw new Error(`Missing demo account for role: ${role}`);
  return account.email;
}

const DEMO_USERS: Record<DemoRole, Me> = {
  customer: {
    name: "Mona Hassan",
    email: demoEmail("customer"),
    is_platform_admin: false,
    is_demo: true,
    store: null,
  },
  vendor: {
    name: "Karim Mansour",
    email: demoEmail("vendor"),
    is_platform_admin: false,
    is_demo: true,
    store: {
      id: "3",
      slug: "copper-kettle",
      name: "Copper Kettle",
      status: "active",
    },
  },
  admin: {
    name: "Sara Nabil",
    email: demoEmail("admin"),
    is_platform_admin: true,
    is_demo: true,
    store: null,
  },
};

let state: Session | null = null;
const listeners = new Set<() => void>();

function isStore(value: unknown): value is SessionStore {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.slug === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.status === "string" &&
    (storeStatuses as readonly string[]).includes(candidate.status)
  );
}

function sanitizeMe(value: unknown): Me | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.name !== "string" ||
    !candidate.name ||
    typeof candidate.email !== "string" ||
    !candidate.email ||
    typeof candidate.is_platform_admin !== "boolean" ||
    typeof candidate.is_demo !== "boolean"
  ) {
    return null;
  }

  let store: SessionStore | null = null;
  if (candidate.store !== null && candidate.store !== undefined) {
    if (!isStore(candidate.store)) return null;
    store = {
      id: candidate.store.id,
      slug: candidate.store.slug,
      name: candidate.store.name,
      status: candidate.store.status,
    };
  }

  return {
    name: candidate.name,
    email: candidate.email,
    is_platform_admin: candidate.is_platform_admin,
    is_demo: candidate.is_demo,
    store,
  };
}

function read(): Session {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SIGNED_OUT_SESSION;
    const me = sanitizeMe(JSON.parse(raw));
    return me ? { status: "signedIn", me } : SIGNED_OUT_SESSION;
  } catch {
    return SIGNED_OUT_SESSION;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function meForDemoRole(role: DemoRole): Me {
  const user = DEMO_USERS[role];
  return {
    ...user,
    store: user.store ? { ...user.store } : null,
  };
}

export function subscribeSession(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    state = read();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getSessionSnapshot(): Session {
  state ??= read();
  return state;
}

/** Public pages prerender without a user; the client hydrates the real state. */
export function getServerSessionSnapshot(): Session {
  return UNKNOWN_SESSION;
}

export function writeSession(me: Me | null) {
  const storedMe: Me | null = me
    ? {
        name: me.name,
        email: me.email,
        is_platform_admin: me.is_platform_admin,
        is_demo: me.is_demo,
        store: me.store ? { ...me.store } : null,
      }
    : null;
  state = storedMe ? { status: "signedIn", me: storedMe } : SIGNED_OUT_SESSION;
  try {
    if (storedMe) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storedMe));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Private mode or full quota: session still updates for this tab.
  }
  emit();
}

export function clearSession() {
  writeSession(null);
}

/**
 * Gives the signed-in person a store: a new store waiting for review, or one
 * that was sent again. The account menu reads the session, so it shows the
 * store from now on.
 *
 * SWAP POINT (research R5): the real session comes from the httpOnly cookie
 * the BFF sets, not from this store.
 */
export function setSessionStore(store: SessionStore): void {
  const session = getSessionSnapshot();
  if (session.status !== "signedIn") return;
  writeSession({ ...session.me, store: { ...store } });
}
