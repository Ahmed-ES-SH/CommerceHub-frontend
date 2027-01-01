"use client";

import type { ReactNode } from "react";
import PillLink from "@/app/components/global/PillLink";
import { useSession } from "@/app/hooks/global/useSession";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The studio band's "Open a store": the register page. A shared demo account
  goes to Create store instead, which says what that account can see.
*/
export default function HomeOpenStoreLink({ locale, children }: { locale: Locale; children: ReactNode }) {
  const session = useSession();
  const demo = session.status === "signedIn" && session.me.demo_role !== null;

  return (
    <PillLink variant="accent" href={demo ? routes.vendor.createStore(locale) : routes.register(locale)}>
      {children}
    </PillLink>
  );
}
