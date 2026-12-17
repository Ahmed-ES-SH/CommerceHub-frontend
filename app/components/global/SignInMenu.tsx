"use client";

import { LogIn, User, UserPlus } from "lucide-react";
import { Suspense } from "react";
import PathnameReader from "@/app/components/global/PathnameReader";
import PillLink from "@/app/components/global/PillLink";
import Menu, { type MenuRow } from "@/app/components/ui/Menu";
import { headerMenuRows } from "@/app/helpers/global/headerMenuRows";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountIconTriggerClass, accountTriggerClass } from "@/app/lib/global/accountMenu";
import { localeDirection } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  The header's account area for a visitor who is not signed in (build notes
  16): "Sign in" from 560px up, and below 1080px the person icon, whose menu
  holds the way in and the section links that the narrow header hides. When
  compact, the icon and its menu stand alone at every width.
*/
export default function SignInMenu({ compact }: { compact: boolean }) {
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
      {!compact && (
        <Suspense
          fallback={
            <PillLink href={routes.login(locale)} className="h-11 max-sm:hidden">
              {headerTexts.signIn}
            </PillLink>
          }
        >
          <PathnameReader>
            {(pathname) => {
              const current = pathname === routes.login(locale);
              return (
                <PillLink
                  href={routes.login(locale)}
                  aria-current={current ? "page" : undefined}
                  className={cn("h-11 max-sm:hidden", current && "bg-night-ink text-canvas-white")}
                >
                  {headerTexts.signIn}
                </PillLink>
              );
            }}
          </PathnameReader>
        </Suspense>
      )}
      <Menu
        label={t.menuLabel}
        menuLabel={t.menuLabel}
        dir={localeDirection(locale)}
        triggerClassName={cn(
          accountTriggerClass,
          accountIconTriggerClass,
          compact ? "inline-flex" : "hidden max-lg:inline-flex",
        )}
        trigger={<User className="size-5 flex-none" aria-hidden="true" />}
        rows={rows}
      />
    </>
  );
}
