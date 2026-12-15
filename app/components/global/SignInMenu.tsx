"use client";

import Link from "next/link";
import { LogIn, User, UserPlus } from "lucide-react";
import Menu, { type MenuRow } from "@/app/components/ui/Menu";
import { headerMenuRows } from "@/app/helpers/global/headerMenuRows";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountTriggerClass } from "@/app/lib/global/accountMenu";
import { localeDirection } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The header's account area for a visitor who is not signed in: "Sign in" on
  the wide screens, and the same person icon on a phone, whose menu holds the
  way in and the header links (build notes 16).
*/
export default function SignInMenu() {
  const locale = useLocale();
  const t = useTranslation("common.account");
  const headerTexts = useTranslation("common.header");
  const hasFeatured = useHomeHasFeatured();

  const rows: MenuRow[] = [
    {
      id: "signIn",
      label: headerTexts.signIn,
      icon: <LogIn className="size-6" />,
      href: routes.login(locale),
    },
    {
      id: "createAccount",
      label: t.createAccount,
      icon: <UserPlus className="size-6" />,
      href: routes.register(locale),
    },
    ...headerMenuRows(locale, headerTexts, hasFeatured),
  ];

  return (
    <>
      <Link href={routes.login(locale)} className="no-underline max-sm:hidden">
        {headerTexts.signIn}
      </Link>
      <Menu
        label={t.menuLabel}
        menuLabel={t.menuLabel}
        dir={localeDirection(locale)}
        triggerClassName={accountTriggerClass + " hidden max-sm:inline-flex"}
        trigger={<User className="size-5 flex-none" aria-hidden="true" />}
        rows={rows}
      />
    </>
  );
}
