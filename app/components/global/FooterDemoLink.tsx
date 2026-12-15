"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { requestDemoAccounts } from "@/app/hooks/global/useDemoAccountsDialog";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* "Demo accounts" in the footer: the login page with its demo accounts open, also from the login page itself. */
export default function FooterDemoLink({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className: string;
  children: ReactNode;
}) {
  return (
    <Link href={routes.demoAccounts(locale)} onNavigate={requestDemoAccounts} className={className}>
      {children}
    </Link>
  );
}
