"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

/*
  Hands the page's query, without its "?", to its children. Put it inside
  <Suspense>: on a page prepared at build time, useSearchParams() waits for
  the browser, and only the part inside the boundary should wait with it.
*/
export default function SearchParamsReader({ children }: { children: (query: string) => ReactNode }) {
  return children(useSearchParams().toString());
}
