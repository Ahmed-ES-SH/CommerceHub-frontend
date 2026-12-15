"use client";

import type { ReactNode } from "react";
import { useSignInRedirect } from "@/app/hooks/dashboard/useSignInRedirect";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import type { Locale } from "@/app/lib/global/locales";

type SignedInOnlyProps = {
  locale: Locale;
  /** Where the visitor lands after signing in. */
  returnTo: string;
  /** Shown while the session is unknown, and to a visitor who is not signed in. */
  fallback: ReactNode;
  children: ReactNode;
};

/*
  Shows its children to a signed-in person, and everyone in a review state
  `?mock=` (research R6), so the owner can look at each one without signing
  in. Nothing about the person is guessed until the session is known.
*/
export default function SignedInOnly({ locale, returnTo, fallback, children }: SignedInOnlyProps) {
  const session = useSession();
  const scenario = useMockScenario();
  const signedOut = session.status === "signedOut" && scenario === "normal";

  useSignInRedirect(locale, returnTo, signedOut);

  const showsPage = session.status !== "unknown" && !signedOut;
  return <>{showsPage ? children : fallback}</>;
}
