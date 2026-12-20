"use client";

import { accountProfileFor } from "@/app/helpers/dashboard/accountProfile";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Me } from "@/app/lib/global/me";

/*
  Who the page is about: null until the browser knows. The scenario comes
  from useMockScenario(), which answers "normal" on the first render, so the
  person is derived and never held in state.
*/
export function useAccountProfile(data: AccountPageData): { me: Me | null; scenario: string } {
  const session = useSession();
  const scenario = useMockScenario();
  return { me: accountProfileFor(session, scenario, data), scenario };
}
