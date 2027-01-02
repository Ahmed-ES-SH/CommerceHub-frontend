"use client";

import { createContext, useContext } from "react";

export const HomeHasFeaturedContext = createContext(true);

/*
  Whether the home page has a "Featured this week" section, so no link leads
  to one that isn't there (build notes 14).
*/
export function useHomeHasFeatured(): boolean {
  return useContext(HomeHasFeaturedContext);
}
