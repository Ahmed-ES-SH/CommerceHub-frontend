"use client";

import { createContext, useContext } from "react";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";

export const HomeHasFeaturedContext = createContext(true);

/*
  Whether the home page has a "Featured this week" section, so no link leads
  to one that isn't there (build notes 14). Review state: "?mock=nothing-featured",
  read in the browser, because the public pages are prepared before they run.
*/
export function useHomeHasFeatured(): boolean {
  const hasFeatured = useContext(HomeHasFeaturedContext);
  return useMockScenario() !== "nothing-featured" && hasFeatured;
}
