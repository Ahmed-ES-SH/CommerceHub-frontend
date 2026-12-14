import { mockSignOut } from "@/app/helpers/global/mockSignIn";

export type SignOutResult = { ok: true } | { ok: false; error: "failed" };

/*
  Signing out (build notes 16). The session ends and the cart is emptied,
  because the cart is saved in the account.

  SWAP POINT: replace mockSignOut() with a POST to the Next.js logout Route
  Handler, which clears the httpOnly session cookie. The handler answers 204
  when the session ends and 401 when there is no session left to end; a 401
  means the shopper is already signed out, so signing out has succeeded.
*/
export async function signOut(scenario = "normal"): Promise<SignOutResult> {
  if (scenario === "signout-failed") {
    // The connection dropped before the session ended.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: false, error: "failed" };
  }
  await mockSignOut();
  return { ok: true };
}
