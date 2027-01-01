import { forgetCouponsExcept } from "@/app/lib/global/keptCoupons";
import type { Locale } from "@/app/lib/global/locales";
import { sessionAnswerSchema, type Me } from "@/app/lib/global/me";

/*
  Who is signed in, for the interface: an external store, read through
  useSession(). The first component that needs it asks /bff/me once, and
  every other one shares the answer. Nothing here is access control: the
  server checks every page itself (app/helpers/global/currentUser.ts).
*/

export type Session =
  /** Not asked yet, or nobody could answer so far. */
  | { status: "unknown" }
  | { status: "signedOut" }
  | { status: "signedIn"; me: Me };

const UNKNOWN_SESSION: Session = Object.freeze({ status: "unknown" });
const SIGNED_OUT_SESSION: Session = Object.freeze({ status: "signedOut" });

/** The sample session that earlier versions kept in the browser. */
const OLD_STORAGE_KEY = "commercehub.session.v1";

/** Tells the other tabs that someone signed in or out. */
const CHANNEL = "commercehub.session";

const FIRST_RETRY_MS = 2000;
const LONGEST_RETRY_MS = 60_000;

let state: Session = UNKNOWN_SESSION;
let channel: BroadcastChannel | null = null;
let started = false;
let lastRequest = 0;
let failures = 0;
let retryTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function show(next: Session) {
  state = next;
  for (const listener of listeners) listener();
}

/** Throws when nobody can say who is signed in: offline, an outage, a bad answer. */
async function askWhoIsSignedIn(): Promise<Session> {
  const response = await fetch("/bff/me", { cache: "no-store" });
  if (!response.ok) throw new Error(`/bff/me answered ${response.status}`);
  const { data } = sessionAnswerSchema.parse(await response.json());
  return data ? { status: "signedIn", me: data } : SIGNED_OUT_SESSION;
}

/*
  An outage changes nothing that is on screen: a signed-in person stays signed
  in, an unknown one stays unknown, and the question is asked again later.
*/
async function refresh() {
  clearTimeout(retryTimer);
  const request = ++lastRequest;
  try {
    const answer = await askWhoIsSignedIn();
    if (request !== lastRequest) return;
    failures = 0;
    // Also after signing out in another tab: nobody else's codes stay in this one.
    forgetCouponsExcept(answer.status === "signedIn" ? answer.me.id : null);
    show(answer);
  } catch {
    if (request !== lastRequest) return;
    const wait = Math.min(FIRST_RETRY_MS * 2 ** failures, LONGEST_RETRY_MS);
    failures += 1;
    retryTimer = setTimeout(refresh, wait);
  }
}

function start() {
  if (started) return;
  started = true;
  try {
    localStorage.removeItem(OLD_STORAGE_KEY);
  } catch {
    // Storage is blocked, so nothing was ever kept there.
  }
  channel = new BroadcastChannel(CHANNEL);
  channel.onmessage = () => void refresh();
  // The Back button can bring a whole page back from before a sign-out.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) void refresh();
  });
  void refresh();
}

export function subscribeSession(listener: () => void): () => void {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

export function getSessionSnapshot(): Session {
  return state;
}

/** Pages are prepared without a person; the browser asks afterwards. */
export function getServerSessionSnapshot(): Session {
  return UNKNOWN_SESSION;
}

/** Asks again who is signed in: after the session may have ended. */
export function refreshSession() {
  void refresh();
}

/**
 * Shows the person as the API has just sent them, here and in the other tabs.
 * It still asks again, because another tab may have signed someone else in
 * while the answer was on its way.
 */
export function showSignedInPerson(me: Me) {
  show({ status: "signedIn", me });
  announceSessionChange();
  refreshSession();
}

/**
 * Keeps the language that was just saved to the account, in this tab only:
 * nothing changes when someone else is signed in by now. It asks again, so
 * that an answer from before the save can't bring the old language back.
 */
export function keepAccountLanguage(userId: number, locale: Locale) {
  if (state.status !== "signedIn" || state.me.id !== userId) return;
  show({ status: "signedIn", me: { ...state.me, locale } });
  refreshSession();
}

/** Call it after the cookie or the account changed: the other tabs ask again. */
export function announceSessionChange() {
  channel?.postMessage("changed");
}
