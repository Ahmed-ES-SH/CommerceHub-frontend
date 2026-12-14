"use client";

import Link from "next/link";
import { useSession } from "@/app/hooks/global/useSession";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountPages } from "@/app/lib/global/accountMenu";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Sell on CommerceHub" in the header. A visitor who is not signed in sells
  through the register page; a signed-in person opens a store, whose page
  has not landed yet, so the link stays out until it does.
*/
export default function HeaderSellLink({
  locale,
  className,
}: {
  locale: Locale;
  className: string;
}) {
  const session = useSession();
  const t = useTranslation("common.header");
  const signedIn = session.status === "signedIn";
  if (signedIn && !accountPages.openStore) return null;

  const href = signedIn ? routes.vendor.createStore(locale) : routes.register(locale);
  const unknown = session.status === "unknown";

  return (
    <Link
      href={href}
      aria-hidden={unknown || undefined}
      tabIndex={unknown ? -1 : undefined}
      className={unknown ? className + " invisible" : className}
    >
      {t.sell}
    </Link>
  );
}
