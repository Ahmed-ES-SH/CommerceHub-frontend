"use client";

import { useSyncExternalStore } from "react";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";

/** The address does not change while the page stands, so there is nothing to watch. */
function subscribe(): () => void {
  return () => {};
}

/** The switch in the address, read in the browser. */
function getClientScenario(): string {
  return getMockScenario(new URLSearchParams(window.location.search));
}

/** The server does not read the address's query, so the page starts normal. */
function getServerScenario(): string {
  return "normal";
}

/*
  The development state switch in the address (research R6). The address is
  read in the browser, because a public page is prepared before it runs.
*/
export function useMockScenario(): string {
  return useSyncExternalStore(subscribe, getClientScenario, getServerScenario);
}
