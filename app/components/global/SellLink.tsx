"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSession } from "@/app/hooks/global/useSession";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  The way to start selling, in the header and the footer. A visitor who is
  not signed in sells through the register page; a signed-in person goes to
  Create store. Until the session is known the link keeps its space, hidden.
*/
export default function SellLink({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className: string;
  children: ReactNode;
}) {
  const session = useSession();
  const signedIn = session.status === "signedIn";
  const unknown = session.status === "unknown";

  return (
    <Link
      href={signedIn ? routes.vendor.createStore(locale) : routes.register(locale)}
      aria-hidden={unknown || undefined}
      tabIndex={unknown ? -1 : undefined}
      className={cn(className, unknown && "invisible")}
    >
      {children}
    </Link>
  );
}
