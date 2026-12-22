"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, User } from "lucide-react";
import AccountMenuIdentity from "@/app/components/global/AccountMenuIdentity";
import Menu, { type MenuRow } from "@/app/components/ui/Menu";
import { accountMenuRows } from "@/app/helpers/global/accountMenuRows";
import { headerMenuRows } from "@/app/helpers/global/headerMenuRows";
import { signOut } from "@/app/helpers/global/signOut";
import { skipLeaveWarning } from "@/app/helpers/global/skipLeaveWarning";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountIconTriggerClass, accountTriggerClass } from "@/app/lib/global/accountMenu";
import { localeDirection } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";
import { clearCartForSignOut } from "@/app/lib/global/shopperCart/shopperCartStore";
import { keepToastForNextPage } from "@/app/lib/global/toastAfterLoad";
import { cn } from "@/app/lib/global/utils";

/*
  The account menu of the header (build notes 16): the person, the rows that
  person may open, and the way out.
*/
export default function AccountMenuSignedIn({ me, compact }: { me: Me; compact: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslation("common.account");
  const headerTexts = useTranslation("common.header");
  const hasFeatured = useHomeHasFeatured();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(null);
    const result = await signOut(locale);
    if (!result.ok) {
      setSigningOut(false);
      setSignOutError(t.signOutFailed);
      return;
    }
    // Not through useShopperCart(): the dashboards use this menu too, and they
    // need no cart.
    clearCartForSignOut();
    keepToastForNextPage(t.signedOut);
    handleOpenChange(false);
    // A new document: the router keeps visited pages in memory, and they hold
    // what this person saw.
    skipLeaveWarning();
    window.location.assign(routes.home(locale));
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    // A failed sign-out is reported while the menu is open; it does not wait
    // for the next time the menu opens.
    if (!next) setSignOutError(null);
  }

  const rows: MenuRow[] = [
    ...headerMenuRows(locale, headerTexts, hasFeatured),
    ...accountMenuRows({
      me,
      locale,
      pathname,
      texts: t,
      signingOut,
      onSignOut: () => {
        void handleSignOut();
      },
    }),
  ];

  return (
    <Menu
      label={t.account}
      menuLabel={t.menuLabel}
      dir={localeDirection(locale)}
      open={open}
      onOpenChange={handleOpenChange}
      triggerClassName={cn(accountTriggerClass, "inline-flex", compact && accountIconTriggerClass)}
      trigger={
        <>
          <User className="size-5 flex-none" aria-hidden="true" />
          {!compact && (
            <>
              <span className="max-sm:sr-only">{t.account}</span>
              <ChevronDown
                className="size-5 flex-none max-sm:hidden group-data-[state=open]/trigger:rotate-180"
                aria-hidden="true"
              />
            </>
          )}
        </>
      }
      header={<AccountMenuIdentity me={me} />}
      rows={rows}
      alert={signOutError}
    />
  );
}
