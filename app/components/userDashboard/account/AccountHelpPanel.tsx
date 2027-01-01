"use client";

import Link from "next/link";
import { CircleHelp, KeyRound, Package, Store, type LucideIcon } from "lucide-react";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountPanelHeading from "@/app/components/userDashboard/account/AccountPanelHeading";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type Shortcut = {
  key: "orders" | "stores" | "password";
  icon: LucideIcon;
  href: string;
};

/*
  "Need a hand?": the quick ways to the shopper pages people open most.
  Each row leads to a page that exists.
*/
export default function AccountHelpPanel() {
  const t = useTranslation("account.help");
  const locale = useLocale();
  const shortcuts: Shortcut[] = [
    { key: "orders", icon: Package, href: routes.myOrders(locale) },
    { key: "stores", icon: Store, href: routes.stores(locale) },
    { key: "password", icon: KeyRound, href: routes.forgotPassword(locale) },
  ];

  return (
    <AccountPanel headingId="account-help-heading" tone="night">
      <div className="flex flex-col gap-2">
        <AccountPanelHeading id="account-help-heading" icon={CircleHelp}>
          {t.title}
        </AccountPanelHeading>
        <p className="m-0 text-[1.02rem] text-ink-haze">{t.text}</p>
      </div>
      <ul className="-my-2 flex flex-1 flex-col divide-y divide-ink-rule lg:flex-row lg:divide-x lg:divide-y-0">
        {shortcuts.map(({ key, icon: Icon, href }) => (
          <li key={key} className="lg:flex-1 lg:px-6 lg:first:ps-0 lg:last:pe-0">
            <Link
              href={href}
              className="group flex min-h-11 items-center gap-3 rounded-lg py-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink-line bg-ink-raised text-marigold">
                <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" focusable="false" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-bold text-canvas-white group-hover:underline">
                  {t.items[key].title}
                </span>
                <span className="text-[0.9rem] leading-snug text-ink-haze">
                  {t.items[key].text}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AccountPanel>
  );
}
