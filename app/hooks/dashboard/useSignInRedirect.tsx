"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Sends a visitor who is not signed in to sign in, and back to `returnTo`
  after. The pages that need the rule share it here, so it exists once.
*/
export function useSignInRedirect(locale: Locale, returnTo: string, signedOut: boolean): void {
  const router = useRouter();

  // SWAP POINT (research R5): the page's own rule, not access control. The
  // L1 auth task replaces it with the session check the BFF cookie gives.
  useEffect(() => {
    if (signedOut) router.replace(routes.login(locale, returnTo));
  }, [signedOut, router, locale, returnTo]);
}
