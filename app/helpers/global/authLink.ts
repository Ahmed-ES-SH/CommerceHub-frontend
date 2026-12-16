import { safeReturnPath } from "@/app/helpers/global/signInDestination";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The auth pages keep the return path between each other, so a visitor sent
  to sign in from another page still lands there after creating an account.
  An unsafe path is dropped, exactly as signInDestination and
  registerDestination do on submit.
*/
export function loginLink(locale: Locale, next?: string | null): string {
  return routes.login(locale, safeReturnPath(next ?? null) ?? undefined);
}

export function registerLink(locale: Locale, next?: string | null): string {
  return routes.register(locale, safeReturnPath(next ?? null) ?? undefined);
}
