"use client";

import { accountProfileFor, type AccountProfile } from "@/app/helpers/dashboard/accountProfile";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import { useSignInRedirect } from "@/app/hooks/dashboard/useSignInRedirect";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Who the page is about, and the way to sign in for a visitor who is not.
  The scenario comes from useMockScenario(), which answers "normal" on the
  first render, so the profile is derived and never held in state.
*/
export function useAccountProfile(
  locale: Locale,
  data: AccountPageData,
): { profile: AccountProfile; scenario: string } {
  const session = useSession();
  const scenario = useMockScenario();
  const profile = accountProfileFor(session, scenario, data);
  const signedOut = profile.kind === "signedOut";

  useSignInRedirect(locale, routes.account(locale), signedOut);

  return { profile, scenario };
}
