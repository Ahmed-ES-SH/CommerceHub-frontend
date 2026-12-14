"use client";

import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";

/*
  The scenario an admin action runs in. The signed-in demo admin is always
  "demo", so the sample helpers refuse the change as the API will.
*/
export function useAdminActionScenario(): string {
  const scenario = useMockScenario();
  const session = useSession();
  const isDemoAdmin =
    session.status === "signedIn" && session.me.is_platform_admin && session.me.is_demo;
  return isDemoAdmin ? "demo" : scenario;
}
