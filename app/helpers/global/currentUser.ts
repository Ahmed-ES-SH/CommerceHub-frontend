import "server-only";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { clientIp } from "@/app/helpers/global/clientIp";
import { fetchMe } from "@/app/helpers/global/fetchMe";
import { safeReturnPath } from "@/app/helpers/global/signInDestination";
import type { Locale } from "@/app/lib/global/locales";
import type { Me, SessionStore } from "@/app/lib/global/me";
import { PAGE_PATH_HEADER } from "@/app/lib/global/pagePathHeader";
import { routes } from "@/app/lib/global/routes";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/*
  Access control for pages and server actions. Every page that shows someone's
  data calls one of the require functions itself, right before it loads that
  data: a layout does not run again when the visitor moves between its pages.

  They read the request, so they belong inside <Suspense>.
*/

/** Laravel did not say who this is. It is not the same as being signed out. */
export class SessionUnavailableError extends Error {
  override name = "SessionUnavailableError";
}

/**
 * The signed-in person, or null. Asked once per request, however many
 * components need it. Throws SessionUnavailableError when Laravel gives no
 * answer, so an outage never sends a signed-in person to the sign-in page.
 */
export const getCurrentUser = cache(async (): Promise<Me | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const answer = await fetchMe({ token, clientIp: clientIp(await headers()) });
  if (answer.kind === "ok") return answer.data;
  if (answer.kind === "refused" && answer.status === 401) return null;
  throw new SessionUnavailableError("The API did not say who is signed in");
});

/** The address of the page that is being asked for (proxy.ts writes it). */
async function requestedPath(): Promise<string | undefined> {
  return safeReturnPath((await headers()).get(PAGE_PATH_HEADER)) ?? undefined;
}

/** Sends the visitor to sign in, and back to this address after. */
export async function redirectToSignIn(locale: Locale): Promise<never> {
  redirect(routes.login(locale, await requestedPath()));
}

/** A visitor who is not signed in goes to sign in, and comes back here after. */
export async function requireSignedIn(locale: Locale): Promise<Me> {
  return (await getCurrentUser()) ?? redirectToSignIn(locale);
}

/** The seller dashboard. Without a store it looks like a page that doesn't exist. */
export async function requireStoreOwner(locale: Locale): Promise<Me & { store: SessionStore }> {
  const me = await requireSignedIn(locale);
  const { store } = me;
  if (!store) notFound();
  return { ...me, store };
}

/** The admin dashboard. For anyone else it looks like a page that doesn't exist. */
export async function requirePlatformAdmin(locale: Locale): Promise<Me> {
  const me = await requireSignedIn(locale);
  if (!me.is_platform_admin) notFound();
  return me;
}
