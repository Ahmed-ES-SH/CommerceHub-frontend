import { demoAccounts, type DemoRole } from "@/app/lib/global/demoAccounts";

export type SignInResult = { ok: true; role: DemoRole } | { ok: false; error: "invalidCredentials" };

// Long enough to show the form's pending state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Mocked sign-in: accepts only the demo accounts and returns their role.

  SWAP POINT for the BFF login (spec §15.2, PRD US-AUTH-01): replace the body
  with a POST to the Next.js login Route Handler, which calls Laravel's
  POST /auth/login and keeps the token in an httpOnly cookie. The handler
  answers with the user (MeResource) only, never the token; map it to a role
  (is_platform_admin → admin, store → vendor, otherwise customer), and map a
  422 to "invalidCredentials". No cookie or token is set here.
*/
export async function mockSignIn(email: string, password: string): Promise<SignInResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  const normalized = email.trim().toLowerCase();
  const account = demoAccounts.find(
    (candidate) => candidate.email === normalized && candidate.password === password,
  );
  return account ? { ok: true, role: account.role } : { ok: false, error: "invalidCredentials" };
}
