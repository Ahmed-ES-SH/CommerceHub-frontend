import { demoAccounts, type DemoRole } from "@/app/lib/global/demoAccounts";
import { clearSession, meForDemoRole, writeSession } from "@/app/lib/global/mockSession";

export type SignInResult = { ok: true; role: DemoRole } | { ok: false; error: "invalidCredentials" };

// Long enough to show the form's pending state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Mocked sign-in: accepts only the demo accounts, updates the sample session
  store and returns their role.

  SWAP POINT for the BFF login (spec §15.2, PRD US-AUTH-01, research R5):
  replace the body with a POST to the Next.js login Route Handler, which calls
  Laravel's POST /auth/login and keeps the token in an httpOnly cookie. The
  handler answers with the user (MeResource) only, never the token; map it to
  a role (is_platform_admin → admin, store → vendor, otherwise customer), and
  map a 422 to "invalidCredentials". This client store is NOT access control.
*/
export async function mockSignIn(email: string, password: string): Promise<SignInResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  const normalized = email.trim().toLowerCase();
  const account = demoAccounts.find(
    (candidate) => candidate.email === normalized && candidate.password === password,
  );
  if (!account) return { ok: false, error: "invalidCredentials" };
  writeSession(meForDemoRole(account.role));
  return { ok: true, role: account.role };
}

/*
  Mocked sign-out: clears the sample session store after a short delay so the
  menu's "Signing out…" state can be seen.

  SWAP POINT: replace with a POST to the Next.js logout Route Handler.
*/
export async function mockSignOut(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  clearSession();
}
