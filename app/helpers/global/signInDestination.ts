import type { DemoRole } from "@/app/lib/global/demoAccounts";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

// Where each role lands after signing in when no return path is given.
const roleHome: Record<DemoRole, (locale: Locale) => string> = {
  customer: routes.home,
  vendor: routes.vendor.overview,
  admin: routes.admin.overview,
};

// "next" is the brief's name; spec §7.1 uses "redirect" (/login?redirect=/checkout/…).
const RETURN_PARAMS = ["next", "redirect"] as const;

/*
  A return path is safe only when it stays on this site (PRD US-AUTH-03 AC1):
  it starts with "/" but not "//" or "/\", and holds no backslash or control
  character that a browser could read as another host.
*/
export function safeReturnPath(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return null;
  return value;
}

/** The first safe return path in the query, "next" before "redirect". */
export function returnPath(search: Pick<URLSearchParams, "get">): string | null {
  for (const param of RETURN_PARAMS) {
    const path = safeReturnPath(search.get(param));
    if (path) return path;
  }
  return null;
}

// The page to open after a successful sign-in: a safe return path from the
// query string first, otherwise the role's home.
export function signInDestination(locale: Locale, role: DemoRole, search: URLSearchParams): string {
  return returnPath(search) ?? roleHome[role](locale);
}
