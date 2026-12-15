"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/*
  Hands the page's path to its children. Put it inside <Suspense>: on a route
  with a param that is unknown at build time, usePathname() waits for the
  request, and only the part inside the boundary should wait with it.
*/
export default function PathnameReader({ children }: { children: (pathname: string) => ReactNode }) {
  return children(usePathname());
}
