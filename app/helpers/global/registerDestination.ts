import type { AccountType } from "@/app/helpers/global/mockRegister";
import { safeReturnPath } from "@/app/helpers/global/signInDestination";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Where a new account lands: a safe ?next= path when the visitor came from
  one (PRD US-AUTH-03), otherwise the page that belongs to the kind of
  account.

  A new vendor opens a store next (spec US2, scenario 1): the Create store
  page takes the draft store the registration left behind.
*/

const accountHome: Record<AccountType, (locale: Locale) => string> = {
  shopper: routes.home,
  vendor: routes.vendor.createStore,
};

export function registerDestination(
  locale: Locale,
  search: URLSearchParams,
  accountType: AccountType,
): string {
  return safeReturnPath(search.get("next")) ?? accountHome[accountType](locale);
}
