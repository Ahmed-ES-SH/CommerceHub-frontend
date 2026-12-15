"use client";

import type { ReactNode } from "react";
import { HomeHasFeaturedContext } from "@/app/hooks/global/useHomeHasFeatured";

/* The layout knows the home page's data; the header, its menus and the empty cart only need this answer. */
export default function HomeHasFeaturedProvider({
  hasFeatured,
  children,
}: {
  hasFeatured: boolean;
  children: ReactNode;
}) {
  return <HomeHasFeaturedContext value={hasFeatured}>{children}</HomeHasFeaturedContext>;
}
