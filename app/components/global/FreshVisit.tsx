"use client";

import { Fragment, type ReactNode } from "react";
import { useRouter } from "next/navigation";

/*
  Starts its content again on every new visit. With cacheComponents, Next.js
  keeps a page it leaves, so a form would reopen with the text the seller
  chose to lose, or with old server data. The browser's Back button still
  brings the page back as it was.
*/
export default function FreshVisit({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
